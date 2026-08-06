import { ConfigService } from '@nestjs/config'
import type { PassportOptions } from '@walkcat/passport/dist/interfaces/passport-options.interface'

import type { AllConfigs } from '../interfaces'

export function getPassportConfig(
	configService: ConfigService<AllConfigs>
): PassportOptions {
	const secretKey = configService.getOrThrow('passport.secretKey', {
		infer: true
	})
	return {
		secretKey
	}
}
