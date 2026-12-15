import type { z } from 'zod'
import type { loginSchema, registerSchema } from '../schemas/auth'
import type { Plan } from '../utils/plans'

export type RegisterInput = z.infer<typeof registerSchema>
export type LoginInput = z.infer<typeof loginSchema>

export interface CurrentUser {
  id: string
  email: string
  displayName: string
  avatarFilename: string | null
  plan: Plan
}
