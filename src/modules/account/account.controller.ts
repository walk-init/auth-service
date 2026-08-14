import { Controller } from '@nestjs/common'
import { GrpcMethod } from '@nestjs/microservices'
import type {
	GetAccountRequest,
	GetAccountResponse
} from '@walkcat/contracts/gen/account'

import { AccountService } from './account.service'

@Controller()
export class AccountController {
	constructor(private readonly accountService: AccountService) {}

	@GrpcMethod('AccountService', 'GetAccount')
	public async getAccount(
		request: GetAccountRequest
	): Promise<GetAccountResponse> {
		return await this.accountService.getAccount(request)
	}
}
