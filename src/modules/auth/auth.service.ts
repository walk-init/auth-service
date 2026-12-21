import { Injectable } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { RpcException } from '@nestjs/microservices'
import { Account } from '@prisma/generated/client'
import { RpcStatus } from '@walkcat/common/dist/enums'
import type {
	RefreshTokenRequest,
	RefreshTokenResponse,
	SendOTPRequest,
	SendOTPResponse,
	VerifyOTPRequest
} from '@walkcat/contracts/gen/auth'
import { PassportService } from '@walkcat/passport'

import { type AllConfigs } from '@/config'
import { MessagingService } from '@/infrastructure/messaging/messaging.service'
import { OtpService } from '@/modules/otp/otp.service'
import { UserRepository } from '@/shared/repositories'

import { UsersClientGrpc } from '../users/users.grpc'

import { AuthRepository } from './auth.repository'

@Injectable()
export class AuthService {
	private readonly ACCESS_TTL: number
	private readonly REFRESH_TTL: number

	public constructor(
		private readonly authRepository: AuthRepository,
		private readonly otpService: OtpService,
		private readonly passportService: PassportService,
		private readonly configService: ConfigService<AllConfigs>,
		private readonly userRepository: UserRepository,
		private readonly messagingService: MessagingService,
		private readonly usersClientGrpc: UsersClientGrpc
	) {
		this.ACCESS_TTL = configService.getOrThrow('passport.accessTtl', {
			infer: true
		})
		this.REFRESH_TTL = configService.getOrThrow('passport.refreshTtl', {
			infer: true
		})
	}

	public async sendOtp(data: SendOTPRequest): Promise<SendOTPResponse> {
		const { identifier, type } = data
		let account: Account | null

		if (type === 'phone') {
			account = await this.userRepository.FindByPhone(identifier)
		} else {
			account = await this.userRepository.FindByEmail(identifier)
		}
		if (!account) {
			account = await this.authRepository.createAccountOtp({
				phone: type === 'phone' ? identifier : undefined,
				email: type === 'email' ? identifier : undefined
			})
		}
		const { code } = await this.otpService.sendOtp(
			identifier,
			type as 'phone' | 'email'
		)

		await this.messagingService.sendOtpRequested({
			identifier,
			type,
			code
		})
		console.log('code', code)

		return { ok: true }
	}

	public async verifyOtp(data: VerifyOTPRequest) {
		const { identifier, type, code } = data

		await this.otpService.verifyOtp(
			identifier,
			type as 'phone' | 'email',
			code
		)

		let account: Account | null

		if (type === 'phone') {
			account = await this.userRepository.FindByPhone(identifier)
		} else {
			account = await this.userRepository.FindByEmail(identifier)
		}
		if (!account) {
			throw new RpcException({
				code: RpcStatus.NOT_FOUND,
				details: 'Account not found'
			})
		}
		if (type === 'phone' && !account.isPhoneVerified) {
			await this.userRepository.updateAccount(account.id, {
				isPhoneVerified: true
			})
		}
		if (type === 'email' && !account.isEmailVerified) {
			await this.userRepository.updateAccount(account.id, {
				isEmailVerified: true
			})
		}

		await this.usersClientGrpc.create({
			id: account.id
		})

		return this.generateTokens(account.id)
	}
	public async refreshToken(
		data: RefreshTokenRequest
	): Promise<RefreshTokenResponse> {
		const { refreshToken } = data
		const result = this.passportService.verify(refreshToken)
		if (!result.valid) {
			throw new RpcException({
				code: RpcStatus.UNAUTHENTICATED,
				details: 'Invalid refresh token or user not found'
			})
		}
		return this.generateTokens(result.userId)
	}

	private generateTokens(accountId: string) {
		const payload = accountId
		const accessToken = this.passportService.generate(
			payload,
			this.ACCESS_TTL
		)
		const refreshToken = this.passportService.generate(
			payload,
			this.REFRESH_TTL
		)
		return {
			accessToken,
			refreshToken
		}
	}
}
