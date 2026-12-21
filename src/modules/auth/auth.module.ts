import { Module } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { PassportModule } from '@walkcat/passport'

import { getPassportConfig } from '@/config'
import { OtpService } from '@/modules/otp/otp.service'
import { UsersModule } from '@/modules/users/users.module'
import { UserRepository } from '@/shared/repositories/user.repository'

import { AuthController } from './auth.controller'
import { AuthRepository } from './auth.repository'
import { AuthService } from './auth.service'

@Module({
	imports: [
		PassportModule.registerAsync({
			useFactory: getPassportConfig,
			inject: [ConfigService]
		}),
		UsersModule
	],
	controllers: [AuthController],
	providers: [AuthService, AuthRepository, OtpService, UserRepository]
})
export class AuthModule {}
