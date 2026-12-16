import { z } from 'zod'
import { TRANSPORT_MODES } from '../utils/transports'
import { currentPasswordSchema, displayNameSchema, emailSchema, newPasswordSchema } from './auth'

export const BIO_MAX_LENGTH = 500
export const DESTINATIONS_MAX_LENGTH = 200
export const TRAVEL_STYLE_MAX_LENGTH = 100

// Un champ laissé vide est enregistré comme absent
function optionalText(maxLength: number) {
  return z
    .string('Ce champ doit contenir du texte.')
    .trim()
    .max(maxLength, `${maxLength} caractères maximum.`)
    .transform(value => value || null)
    .nullable()
}

export const profileSchema = z.object({
  displayName: displayNameSchema,
  bio: optionalText(BIO_MAX_LENGTH),
  favoriteDestinations: optionalText(DESTINATIONS_MAX_LENGTH),
  preferredTransport: z.enum(TRANSPORT_MODES, 'Choisis un transport de la liste.').nullable(),
  travelStyle: optionalText(TRAVEL_STYLE_MAX_LENGTH)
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
