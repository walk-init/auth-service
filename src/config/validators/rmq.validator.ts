import { IsNotEmpty, IsString, IsUrl } from 'class-validator'

export class RmqValidator {
	@IsUrl({
		protocols: ['amqp', 'amqps'],
		require_tld: false,
		require_protocol: true
	})
	@IsString()
	@IsNotEmpty()
	public RMQ_URLS: string

	@IsString()
	@IsNotEmpty()
	public RMQ_QUEUE: string
}
