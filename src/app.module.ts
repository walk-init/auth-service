import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'

import {
	DATABASE_ENV,
	GRPC_ENV,
	PASSPORT_ENV,
	REDIS_ENV,
	RMQ_ENV
} from './config'
import { MessagingModule } from './infrastructure/messaging/messaging.module'
import { PrismaModule } from './infrastructure/prisma/prisma.module'
import { RedisModule } from './infrastructure/redis/redis.module'
import { AccountModule } from './modules/account/account.module'
import { AuthModule } from './modules/auth/auth.module'
import { OtpModule } from './modules/otp/otp.module'
import { UsersModule } from './modules/users/users.module'
import { MetricsModule } from './observability/metrics/metrics.module'

@Module({
	imports: [
		ConfigModule.forRoot({
			isGlobal: true,
			envFilePath: [
				`.env.${process.env.NODE_ENV}.local`,
				`.env.${process.env.NODE_ENV}`,
				`.env`
			],
			load: [GRPC_ENV, DATABASE_ENV, REDIS_ENV, PASSPORT_ENV, RMQ_ENV],
			expandVariables: true
		}),
		PrismaModule,
		RedisModule,
		MessagingModule,
		MetricsModule,
		AuthModule,
		OtpModule,
		AccountModule,
		UsersModule
	]
})
export class AppModule {}
