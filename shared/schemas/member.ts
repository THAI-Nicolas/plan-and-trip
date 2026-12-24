import { z } from 'zod'

// On ne devient propriétaire que par un transfert
export const assignableRoleSchema = z.enum(['editor', 'viewer'], 'Choisis un rôle.')

export const memberRoleSchema = z.object({ role: assignableRoleSchema })

export const ownershipTransferSchema = z.object({ memberId: z.uuid('Choisis un membre du voyage.') })
