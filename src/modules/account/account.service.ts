import { Injectable } from '@nestjs/common'
import { RpcException } from '@nestjs/microservices'
import { convertEnum, RpcStatus } from '@walkcat/common'
import {
	GetAccountRequest,
	GetAccountResponse,
	RoleName
} from '@walkcat/contracts/gen/account'

import { AccountRepository } from './account.repository'

@Injectable()
export class AccountService {
	public constructor(private readonly accountRepository: AccountRepository) {}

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
}
