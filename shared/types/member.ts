import type { z } from 'zod'
import type { memberRoleSchema } from '../schemas/member'

export type MemberRoleInput = z.output<typeof memberRoleSchema>
