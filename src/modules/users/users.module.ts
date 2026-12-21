import { Module } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { ClientsModule, Transport } from '@nestjs/microservices'
import { PATH_TO_PROTO_FILES } from '@walkcat/contracts'

import type { AllConfigs } from '@/config'

import { UsersClientGrpc } from './users.grpc'

@Module({
	imports: [
		ClientsModule.registerAsync([
			{
				name: 'USERS_PACKAGE',
				useFactory: (config: ConfigService<AllConfigs>) => ({
					transport: Transport.GRPC,
					options: {
						package: 'users.v1',
						protoPath: PATH_TO_PROTO_FILES.USERS,
						url: config.get<string>('grpc.clients.users', {
							infer: true
						})
					}
				}),
				inject: [ConfigService]
			}
		])
	],
	providers: [UsersClientGrpc],
	exports: [UsersClientGrpc]
})
export class UsersModule {}
