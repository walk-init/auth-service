import { Injectable } from '@nestjs/common'
import type { Account } from '@prisma/generated/client'
import type { AccountUpdateInput } from '@prisma/generated/internal/prismaNamespace'

import { PrismaService } from '@/infrastructure/prisma/prisma.service'

@Injectable()
export class UserRepository {
	constructor(private readonly prisma: PrismaService) {}

	public async FindByEmail(email: string): Promise<Account | null> {
		return this.prisma.account.findUnique({
			where: { email }
		})
	}

	public async FindByPhone(phone: string): Promise<Account | null> {
		return this.prisma.account.findUnique({
			where: { phone }
		})
	}
	public async updateAccount(
		id: string,
		data: AccountUpdateInput
	): Promise<Account> {
		return this.prisma.account.update({
			where: { id },
			data
		})
	}
}
