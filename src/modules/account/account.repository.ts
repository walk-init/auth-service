import { Injectable } from '@nestjs/common'
import { Account } from '@prisma/generated/client'

import { PrismaService } from '@/infrastructure/prisma/prisma.service'

@Injectable()
export class AccountRepository {
	public constructor(private readonly prisma: PrismaService) {}

	public async findAccountById(id: string): Promise<Account | null> {
		return this.prisma.account.findUnique({
			where: { id }
		})
	}
}
