import type { z } from 'zod'
import type { emailChangeSchema, passwordChangeSchema, profileSchema } from '../schemas/profile'

// Saisie du formulaire, puis valeurs nettoyées par le schéma
export type ProfileForm = z.input<typeof profileSchema>
export type ProfileInput = z.output<typeof profileSchema>

export type EmailChangeInput = z.output<typeof emailChangeSchema>
export type PasswordChangeInput = z.output<typeof passwordChangeSchema>
