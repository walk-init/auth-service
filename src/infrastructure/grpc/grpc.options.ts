import { GrpcOptions } from '@nestjs/microservices'
import { PATH_TO_PROTO_FILES } from '@walkcat/contracts'

// Добавление паектов и путей должно быть по порядку зависимости, т.к. grpc не поддерживает зависимости между пакетами
export const grpcPackage = ['auth.v1', 'account.v1']
export const protoPath = [PATH_TO_PROTO_FILES.AUTH, PATH_TO_PROTO_FILES.ACCOUNT]
export const protoOptions: NonNullable<GrpcOptions['options']['loader']> = {
	keepCase: false,
	longs: String,
	enums: String,
	defaults: true,
	oneofs: true
}
