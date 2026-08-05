import { type INestApplication } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { type MicroserviceOptions, Transport } from '@nestjs/microservices'

import type { AllConfigs } from '@/config'

import { grpcPackage, protoOptions, protoPath } from './grpc.options'

export function createGrpcServer(
	app: INestApplication,
	configGrpc: ConfigService<AllConfigs>
) {
	const { host, port } = configGrpc.getOrThrow('grpc', { infer: true })

	app.connectMicroservice<MicroserviceOptions>({
		transport: Transport.GRPC,
		options: {
			package: grpcPackage,
			protoPath: protoPath,
			url: `${host}:${port}`,
			loader: protoOptions
		}
	})

	console.log(`Auth service is running on ${host}:${port}`)
}
