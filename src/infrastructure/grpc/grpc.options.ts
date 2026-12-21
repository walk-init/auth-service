import { GrpcOptions } from '@nestjs/microservices'
import { PATH_TO_PROTO_FILES } from '@walkcat/contracts'

export const grpcPackage = ['auth.v1', 'account.v1', 'users.v1']
export const protoPath = [
	PATH_TO_PROTO_FILES.AUTH,
	PATH_TO_PROTO_FILES.ACCOUNT,
	PATH_TO_PROTO_FILES.USERS
]
export const protoOptions: NonNullable<GrpcOptions['options']['loader']> = {
	keepCase: false,
	longs: String,
	enums: String,
	defaults: true,
	oneofs: true
}
