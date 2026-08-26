import { Controller } from '@nestjs/common'
import { GrpcMethod } from '@nestjs/microservices'
import type {
	ConfirmEmailChangeRequest,
	ConfirmEmailChangeResponse,
	ConfirmPhoneChangeRequest,
	ConfirmPhoneChangeResponse,
	GetAccountRequest,
	GetAccountResponse,
	InitEmailChangeRequest,
	InitEmailChangeResponse,
	InitPhoneChangeRequest,
	InitPhoneChangeResponse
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

	@GrpcMethod('AccountService', 'initEmailChange')
	public async initEmailChange(
		request: InitEmailChangeRequest
	): Promise<InitEmailChangeResponse> {
		return await this.accountService.initEmailChange(request)
	}

	@GrpcMethod('AccountService', 'confirmEmailChange')
	public async confirmEmailChange(
		request: ConfirmEmailChangeRequest
	): Promise<ConfirmEmailChangeResponse> {
		return await this.accountService.confirmEmailChange(request)
	}

	@GrpcMethod('AccountService', 'initPhoneChange')
	public async initPhoneChange(
		request: InitPhoneChangeRequest
	): Promise<InitPhoneChangeResponse> {
		return await this.accountService.initPhoneChange(request)
	}

	@GrpcMethod('AccountService', 'confirmPhoneChange')
	public async confirmPhoneChange(
		request: ConfirmPhoneChangeRequest
	): Promise<ConfirmPhoneChangeResponse> {
		return await this.accountService.confirmPhoneChange(request)
	}
}
