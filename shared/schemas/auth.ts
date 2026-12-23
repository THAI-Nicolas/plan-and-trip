import { z } from 'zod'
import { USER_COLORS } from '../utils/user-colors'

export const PASSWORD_MIN_LENGTH = 12
export const PASSWORD_MAX_LENGTH = 128

export const emailSchema = z
  .string('Indique ton adresse e-mail.')
  .trim()
  .toLowerCase()
  .min(1, 'Indique ton adresse e-mail.')
  .max(254, 'Cette adresse e-mail est trop longue.')
  .pipe(z.email('Cette adresse e-mail n\'est pas valide.'))

export const displayNameSchema = z
  .string('Indique ton nom.')
  .trim()
  .min(2, 'Ton nom doit contenir au moins 2 caractères.')
  .max(50, 'Ton nom ne peut pas dépasser 50 caractères.')

export const newPasswordSchema = z
  .string('Choisis un mot de passe.')
  .min(PASSWORD_MIN_LENGTH, `Ton mot de passe doit contenir au moins ${PASSWORD_MIN_LENGTH} caractères.`)
  .max(PASSWORD_MAX_LENGTH, `Ton mot de passe ne peut pas dépasser ${PASSWORD_MAX_LENGTH} caractères.`)

// Pas de longueur minimum : on vérifie un mot de passe existant, on n'en choisit pas un nouveau
export const currentPasswordSchema = z
  .string('Indique ton mot de passe.')
  .min(1, 'Indique ton mot de passe.')
  .max(PASSWORD_MAX_LENGTH, `Ton mot de passe ne peut pas dépasser ${PASSWORD_MAX_LENGTH} caractères.`)

export const userColorSchema = z.enum(USER_COLORS, 'Choisis une couleur de la liste.')

export const registerSchema = z.object({
  displayName: displayNameSchema,
  email: emailSchema,
  password: newPasswordSchema,
  // Sans choix, le serveur en tire une au hasard
  color: userColorSchema.optional()
})

export const loginSchema = z.object({
  email: emailSchema,
  password: currentPasswordSchema
})
