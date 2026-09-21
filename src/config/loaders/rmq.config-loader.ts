import { ConfigService } from '@nestjs/config'
import { Transport, type RmqOptions } from '@nestjs/microservices'

import type { AllConfigs } from '../interfaces'

export function getRmqClientConfig(
	configService: ConfigService<AllConfigs>
): RmqOptions {
	const { urls, queue } = configService.getOrThrow('rmq', {
		infer: true
	})

	return {
		transport: Transport.RMQ,
		options: {
			urls: [urls],
			queue,
			queueOptions: { durable: true },
			persistent: true
		}
	}
}
