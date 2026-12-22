import type { z } from 'zod'
import type { loginSchema, registerSchema } from '../schemas/auth'
import type { Plan } from '../utils/plans'
import type { UserColor } from '../utils/user-colors'

export type RegisterInput = z.infer<typeof registerSchema>
export type LoginInput = z.infer<typeof loginSchema>

// Ce qui permet de reconnaître une personne à l'écran
export interface UserIdentity {
  displayName: string
  avatarFilename: string | null
  color: UserColor
}

export interface CurrentUser extends UserIdentity {
  id: string
  email: string
  plan: Plan
}
