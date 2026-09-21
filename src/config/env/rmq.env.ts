import { registerAs } from '@nestjs/config'

import { validateEnvironmentVariables } from '@/shared/utils/env'

import type { RmqInterface } from '../interfaces/rmq-config.interface'
import { RmqValidator } from '../validators/rmq.validator'

export const RMQ_ENV = registerAs<RmqInterface>('rmq', () => {
	const env = validateEnvironmentVariables<RmqValidator>(
		process.env,
		RmqValidator
	)
	return {
		urls: env.RMQ_URLS,
		queue: env.RMQ_QUEUE
	}
})
