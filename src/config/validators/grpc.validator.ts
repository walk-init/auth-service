import { IsIP, IsNotEmpty, IsNumber, IsString } from 'class-validator'

export class GrpcValidator {
	@IsString()
	@IsNotEmpty()
	@IsIP()
	public GRPC_HOST: string

	@IsNumber()
	@IsNotEmpty()
	public GRPC_PORT: number

	@IsString()
	@IsNotEmpty()
	public USERS_GRPC_URL: string
}
