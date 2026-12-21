import { Injectable } from '@nestjs/common'
import { RpcException } from '@nestjs/microservices'
import { ContactType } from '@prisma/generated/client'
import { convertEnum, RpcStatus } from '@walkcat/common'
import {
	ConfirmEmailChangeRequest,
	ConfirmEmailChangeResponse,
	ConfirmPhoneChangeRequest,
	ConfirmPhoneChangeResponse,
	GetAccountRequest,
	GetAccountResponse,
	InitEmailChangeRequest,
	InitEmailChangeResponse,
	InitPhoneChangeRequest,
	InitPhoneChangeResponse,
	RoleName
} from '@walkcat/contracts/gen/account'

import { MessagingService } from '@/infrastructure/messaging/messaging.service'
import { UserRepository } from '@/shared/repositories'

import { OtpService } from '../otp/otp.service'

import { AccountRepository } from './account.repository'

@Injectable()
export class AccountService {
	public constructor(
		private readonly messagingService: MessagingService,
		private readonly accountRepository: AccountRepository,
		private readonly userRepository: UserRepository,
		private readonly otpService: OtpService
	) {}

	public async getAccount(
		request: GetAccountRequest
	): Promise<GetAccountResponse> {
		const { id } = request
		const account = await this.accountRepository.findAccountById(id)
		if (!account) {
			throw new RpcException({
				code: RpcStatus.NOT_FOUND,
				message: 'Account not found'
			})
		}
		if (!account.phone && !account.email) {
			throw new RpcException({
				code: RpcStatus.INVALID_ARGUMENT,
				message: 'Phone or email is required'
			})
		}

		return {
			id: account.id,
			phone: account.phone ?? undefined,
			email: account.email ?? undefined,
			isEmailVerified: account.isEmailVerified,
			isPhoneVerified: account.isPhoneVerified,
			roleName: convertEnum(RoleName, account.role)
		}
	}

	public async initEmailChange(
		request: InitEmailChangeRequest
	): Promise<InitEmailChangeResponse> {
		const { email, userId } = request
		const existing = await this.userRepository.FindByEmail(email)
		if (existing) {
			throw new RpcException({
				code: RpcStatus.ALREADY_EXISTS,
				message: 'Email already exists'
			})
		}

		const { code, hash } = await this.otpService.sendOtp(email, 'email')

		await this.messagingService.sendEmailChanged({
			email: email,
			code: code
		})

		await this.accountRepository.upsertPendingChange({
			accountId: userId,
			type: ContactType.EMAIL,
			value: email,
			codeHash: hash,
			codeExpiresAt: new Date(Date.now() + 1000 * 60 * 5) // утилита для времени
		})
		return { ok: true }
	}

	public async confirmEmailChange(
		request: ConfirmEmailChangeRequest
	): Promise<ConfirmEmailChangeResponse> {
		const { userId, code, email } = request
		const pending = await this.accountRepository.findPendingChange(
			userId,
			ContactType.EMAIL
		)
		if (!pending) {
			throw new RpcException({
				code: RpcStatus.NOT_FOUND,
				message: 'Pending change not found'
			})
		}
		if (pending.codeExpiresAt < new Date()) {
			throw new RpcException({
				code: RpcStatus.INVALID_ARGUMENT,
				message: 'Code expired'
			})
		}
		if (pending.value !== email) {
			throw new RpcException({
				code: RpcStatus.INVALID_ARGUMENT,
				message: 'Invalid email'
			})
		}
		await this.otpService.verifyOtp(pending.value, 'email', code)
		await this.userRepository.updateAccount(pending.accountId, {
			email: pending.value,
			isEmailVerified: true
		})
		await this.accountRepository.deletePendingChange(
			pending.accountId,
			ContactType.EMAIL
		)
		return { ok: true }
	}

	public async initPhoneChange(
		request: InitPhoneChangeRequest
	): Promise<InitPhoneChangeResponse> {
		const { phone, userId } = request
		const existing = await this.userRepository.FindByPhone(phone)
		if (existing) {
			throw new RpcException({
				code: RpcStatus.ALREADY_EXISTS,
				message: 'Email already exists'
			})
		}

		const { code, hash } = await this.otpService.sendOtp(phone, 'phone')

		await this.messagingService.sendPhoneChanged({
			phone: phone,
			code: code
		})

		await this.accountRepository.upsertPendingChange({
			accountId: userId,
			type: ContactType.PHONE,
			value: phone,
			codeHash: hash,
			codeExpiresAt: new Date(Date.now() + 1000 * 60 * 5) // утилита для времени
		})
		return { ok: true }
	}

	public async confirmPhoneChange(
		request: ConfirmPhoneChangeRequest
	): Promise<ConfirmPhoneChangeResponse> {
		const { userId, code, phone } = request
		const pending = await this.accountRepository.findPendingChange(
			userId,
			ContactType.PHONE
		)
		if (!pending) {
			throw new RpcException({
				code: RpcStatus.NOT_FOUND,
				message: 'Pending change not found'
			})
		}
		if (pending.codeExpiresAt < new Date()) {
			throw new RpcException({
				code: RpcStatus.INVALID_ARGUMENT,
				message: 'Code expired'
			})
		}
		if (pending.value !== phone) {
			throw new RpcException({
				code: RpcStatus.INVALID_ARGUMENT,
				message: 'Invalid phone'
			})
		}
		await this.otpService.verifyOtp(pending.value, 'phone', code)
		await this.userRepository.updateAccount(pending.accountId, {
			phone: pending.value,
			isPhoneVerified: true
		})
		await this.accountRepository.deletePendingChange(
			pending.accountId,
			ContactType.PHONE
		)
		return { ok: true }
	}
}
