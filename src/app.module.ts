import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'

import { GRPC_ENV } from './config'
import { DATABASE_ENV } from './config'
import { REDIS_ENV } from './config'
import { PASSPORT_ENV } from './config'
import { PrismaModule } from './infrastructure/prisma/prisma.module'
import { RedisModule } from './infrastructure/redis/redis.module'
import { AuthModule } from './modules/auth/auth.module'
import { OtpModule } from './modules/otp/otp.module'
import { AccountModule } from './modules/account/account.module';

@Module({
	imports: [
		ConfigModule.forRoot({
			isGlobal: true,
			load: [GRPC_ENV, DATABASE_ENV, REDIS_ENV, PASSPORT_ENV]
		}),
		PrismaModule,
		RedisModule,
		AuthModule,
		OtpModule,
		AccountModule
	]
})
export class AppModule {}
