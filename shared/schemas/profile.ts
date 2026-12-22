import { z } from 'zod'
import { TRANSPORT_MODES } from '../utils/transports'
import { USER_COLORS } from '../utils/user-colors'
import { currentPasswordSchema, displayNameSchema, emailSchema, newPasswordSchema } from './auth'
import { optionalText } from './text'

export const BIO_MAX_LENGTH = 500
export const DESTINATIONS_MAX_LENGTH = 200
export const TRAVEL_STYLE_MAX_LENGTH = 100

export const profileSchema = z.object({
  displayName: displayNameSchema,
  bio: optionalText(BIO_MAX_LENGTH),
  favoriteDestinations: optionalText(DESTINATIONS_MAX_LENGTH),
  preferredTransport: z.enum(TRANSPORT_MODES, 'Choisis un transport de la liste.').nullable(),
  travelStyle: optionalText(TRAVEL_STYLE_MAX_LENGTH)
})

export const colorSchema = z.object({
  color: z.enum(USER_COLORS, 'Choisis une couleur de la liste.')
})

export const emailChangeSchema = z.object({
  email: emailSchema,
  currentPassword: currentPasswordSchema
})

export const passwordChangeSchema = z
  .object({
    currentPassword: currentPasswordSchema,
    newPassword: newPasswordSchema
  })
  .refine(({ currentPassword, newPassword }) => newPassword !== currentPassword, {
    path: ['newPassword'],
    message: 'Choisis un mot de passe différent de l\'actuel.'
  })
