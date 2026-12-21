import { Inject, Injectable, OnModuleInit } from '@nestjs/common'
import type { ClientGrpc } from '@nestjs/microservices'
import type { UsersServiceClient } from '@walkcat/contracts/gen/users'
import type {
	CreateUserRequest,
	CreateUserResponse
} from '@walkcat/contracts/gen/users'
import { firstValueFrom } from 'rxjs'

@Injectable()
export class UsersClientGrpc implements OnModuleInit {
	// Считаю, что логичение, с такой инциализацией модуль не вызовут, и не будет undefined в запросах
	private usersService!: UsersServiceClient

	public constructor(
		@Inject('USERS_PACKAGE') private readonly client: ClientGrpc
	) {}

	public onModuleInit() {
		this.usersService =
			this.client.getService<UsersServiceClient>('UsersService')
	}

	public create(request: CreateUserRequest): Promise<CreateUserResponse> {
		return firstValueFrom(this.usersService.createUser(request))
	}
}
