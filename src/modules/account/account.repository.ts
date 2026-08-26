import { Injectable } from '@nestjs/common'
import type {
	Account,
	ContactType,
	PendingContactChange
} from '@prisma/generated/client'

import { PrismaService } from '@/infrastructure/prisma/prisma.service'

@Injectable()
export class AccountRepository {
	public constructor(private readonly prisma: PrismaService) {}

	public async findAccountById(id: string): Promise<Account | null> {
		return this.prisma.account.findUnique({
			where: { id }
		})
	}

	public findPendingChange(
		userId: string,
		type: ContactType
	): Promise<PendingContactChange | null> {
		return this.prisma.pendingContactChange.findUnique({
			where: {
				accountId_type: {
					accountId: userId,
					type
				}
			}
		})
	}
	public upsertPendingChange(data: {
		accountId: string
		type: ContactType
		value: string
		codeHash: string
		codeExpiresAt: Date
	}): Promise<PendingContactChange> {
		const { accountId, type, value, codeHash, codeExpiresAt } = data

		return this.prisma.pendingContactChange.upsert({
			where: {
				accountId_type: { accountId, type }
			},
			create: {
				accountId,
				type,
				value,
				codeHash,
				codeExpiresAt
			},
			update: {
				value,
				codeHash,
				codeExpiresAt
			}
		})
	}
	public deletePendingChange(
		accountId: string,
		type: ContactType
	): Promise<PendingContactChange> {
		return this.prisma.pendingContactChange.delete({
			where: {
				accountId_type: {
					accountId,
					type
				}
			}
		})
	}
}
