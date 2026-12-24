import { Global, Module } from '@nestjs/common'
import { APP_INTERCEPTOR } from '@nestjs/core'
import {
	makeCounterProvider,
	makeGaugeProvider,
	makeHistogramProvider,
	PrometheusModule
} from '@willsoto/nestjs-prometheus'

import { HttpMetricsInterceptor } from './http-metrics.interceptor'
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
			name: 'http_request_duration_seconds',
			help: 'HTTP requset latency',
			labelNames: ['service', 'method', 'route', 'status'],
			buckets: [0.05, 0.1, 0.2, 0.3, 0.5, 1, 1.5, 2, 3, 4, 5]
		}),
		makeGaugeProvider({
			name: 'http_requests_in_progress',
			help: 'Number of HTTP requests in progress',
			labelNames: ['service', 'method']
		}),
		makeCounterProvider({
			name: 'http_requests_total',
			help: 'Total number of HTTP requests',
			labelNames: ['service', 'method', 'route', 'status']
		}),
		{
			provide: APP_INTERCEPTOR,
			useClass: HttpMetricsInterceptor
		}
	],
	exports: []
})
export class MetricsModule {}
