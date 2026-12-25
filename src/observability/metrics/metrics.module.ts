import { Global, Module } from '@nestjs/common'
import { APP_INTERCEPTOR } from '@nestjs/core'
import {
	makeCounterProvider,
	makeHistogramProvider,
	PrometheusModule
} from '@willsoto/nestjs-prometheus'

import { GrpcMetricsInterceptor } from './grpc-metrics.interceptor'
import { MetricsController } from './metrics.controller'

@Global()
@Module({
	imports: [
		PrometheusModule.register({
			path: '/metrics',
			controller: MetricsController,
			defaultMetrics: {
				enabled: true
			}
		})
	],
	providers: [
		makeHistogramProvider({
			name: 'grpc_request_duration_seconds',
			help: 'gRPC requset latency',
			labelNames: ['service', 'method']
		}),
		makeCounterProvider({
			name: 'grpc_requests_total',
			help: 'Total gRPC requests',
			labelNames: ['service', 'method', 'status']
		}),
		GrpcMetricsInterceptor,
		{
			provide: APP_INTERCEPTOR,
			useClass: GrpcMetricsInterceptor
		}
	],
	exports: []
})
export class MetricsModule {}
