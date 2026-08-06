import { registerAs } from '@nestjs/config'

import { validateEnvironmentVariables } from '@/shared/utils/env'

import type { PassportConfig } from '../interfaces/passport.interface'
import { PassportValidator } from '../validators/passport.validator'

export const PASSPORT_ENV = registerAs<PassportConfig>('passport', () => {
	const env = validateEnvironmentVariables<PassportValidator>(
		process.env,
		PassportValidator
	)
	return {
		secretKey: env.PASSPORT_SECRET_KEY,
		accessTtl: env.PASSPORT_ACCESS_TTL,
		refreshTtl: env.PASSPORT_REFRESH_TTL
	}
})
