import { Inject, Injectable, Logger, OnModuleInit } from '@nestjs/common'
import { ClientProxy } from '@nestjs/microservices'
import {
	EmailChangedEvent,
	OtpRequestedEvent,
	PhoneChangedEvent
} from '@walkcat/contracts'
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

	public async sendOtpRequested(data: OtpRequestedEvent): Promise<void> {
		this.logger.debug('Sending OTP requested to notifications service')
		await firstValueFrom(
			this.notificationClient.emit('auth.otp.requested', data)
		)
	}
	public async sendPhoneChanged(data: PhoneChangedEvent): Promise<void> {
		this.logger.debug('Sending phone changed to notifications service')
		await firstValueFrom(
			this.notificationClient.emit('account.phone.changed', data)
		)
	}
	public async sendEmailChanged(data: EmailChangedEvent): Promise<void> {
		this.logger.debug('Sending email changed to notifications service')
		await firstValueFrom(
			this.notificationClient.emit('account.email.changed', data)
		)
	}
}
