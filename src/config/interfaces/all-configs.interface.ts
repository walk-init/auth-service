import type { DatabaseInterface } from './database-interface'
import type { GrpcInterface } from './grpc.interface'
import type { PassportConfig } from './passport.interface'
import type { RedisInterface } from './redis.interface'
import type { RmqInterface } from './rmq-config.interface'

export interface AllConfigs {
	grpc: GrpcInterface
	database: DatabaseInterface
	passport: PassportConfig
	redis: RedisInterface
	rmq: RmqInterface
}
