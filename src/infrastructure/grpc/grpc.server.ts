import { type INestApplication } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { type MicroserviceOptions, Transport } from '@nestjs/microservices'

import type { AllConfigs } from '@/config'

import { grpcPackage, protoOptions, protoPath } from './grpc.options'

export function createGrpcServer(
	app: INestApplication,
	config: ConfigService<AllConfigs>
) {
	const host = config.get('grpc.host', { infer: true })
	const port = config.get('grpc.port', { infer: true })

	app.connectMicroservice<MicroserviceOptions>({
		transport: Transport.GRPC,
		options: {
			package: grpcPackage,
			protoPath,
			url: `${host}:${port}`,
			loader: protoOptions
		}
	})
}
