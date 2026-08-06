import { Module } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { PassportModule } from '@walkcat/passport'

import { AllConfigs } from '@/config'
import { OtpService } from '@/modules/otp/otp.service'

import { AuthController } from './auth.controller'
import { AuthRepository } from './auth.repository'
import { AuthService } from './auth.service'

@Module({
	imports: [
		PassportModule.registerAsync({
			useFactory: (configService: AllConfigs) => ({
				secretKey: configService.passport.secretKey,
				accessTtl: configService.passport.accessTtl,
				refreshTtl: configService.passport.refreshTtl
			}),
			inject: [ConfigService<AllConfigs>]
		})
	],
	controllers: [AuthController],
	providers: [AuthService, AuthRepository, OtpService]
})
export class AuthModule {}
