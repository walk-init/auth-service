import {
	type CallHandler,
	type ExecutionContext,
	Injectable,
	type NestInterceptor
} from '@nestjs/common'
import { Counter, Gauge, Histogram } from '@prometheus-io/client'
import { InjectMetric } from '@willsoto/nestjs-prometheus'
import type { Request, Response } from 'express'
import { finalize, Observable } from 'rxjs'

@Injectable()
export class HttpMetricsInterceptor implements NestInterceptor {
	private readonly SERVICE_NAME: string
	constructor(
		@InjectMetric('http_requests_total')
		private readonly counter: Counter<string>,
		@InjectMetric('http_request_duration_seconds')
		private readonly histogram: Histogram<string>,
		@InjectMetric('http_requests_in_progress')
		private readonly gauge: Gauge<string>
	) {
		this.SERVICE_NAME = 'gateway-service'
	}

	intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
		const req = context.switchToHttp().getRequest<Request>()
		const res = context.switchToHttp().getResponse<Response>()

		const method = req.method
		const route = req.route?.path || 'unknown'

		this.gauge.inc({ service: this.SERVICE_NAME, method })
		const endTimer = this.histogram.startTimer()

		return next.handle().pipe(
			finalize(() => {
				const status = res.statusCode.toString()
				this.counter.inc({
					service: this.SERVICE_NAME,
					method,
					route,
					status
				})
				endTimer({
					service: this.SERVICE_NAME,
					method,
					route,
					status
				})
				this.gauge.dec({
					service: this.SERVICE_NAME,
					method
				})
			})
		)
	}
}
