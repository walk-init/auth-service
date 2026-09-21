import { Inject, Injectable, Logger, OnModuleInit } from '@nestjs/common'
import { ClientProxy } from '@nestjs/microservices'
import { firstValueFrom } from 'rxjs'

@Injectable()
export class MessagingService implements OnModuleInit {
	private readonly logger = new Logger(MessagingService.name)

	public constructor(
		@Inject('NOTIFICATIONS_CLIENT')
		private readonly notificationClient: ClientProxy
	) {}

	public async onModuleInit(): Promise<void> {
		await this.notificationClient.connect()
		this.logger.log('Notifications client connected')
	}

	public async sendOtpRequested(data: unknown): Promise<void> {
		this.logger.log('Sending OTP requested to notifications service')
		await firstValueFrom(
			this.notificationClient.emit('auth.otp.requested', data)
		)
	}
}
