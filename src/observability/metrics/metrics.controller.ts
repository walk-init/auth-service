import { Controller, Get, Res } from '@nestjs/common'
import { Public } from '@shared/decorators'
import { PrometheusController } from '@willsoto/nestjs-prometheus'
import type { Response } from 'express'

@Public()
@Controller()
export class MetricsController extends PrometheusController {
	@Get()
	public async index(@Res({ passthrough: true }) response: Response) {
		return super.index(response)
	}
}
