import { z } from 'zod'
import { assignableRoleSchema } from './member'

export const invitationSchema = z.object({
  role: assignableRoleSchema
})

export const invitationCodeSchema = z.string('Écris le code reçu.')
  // Un lien entier est accepté : seule sa fin compte
  .overwrite(text => text.slice(text.lastIndexOf('/') + 1))
  .trim()
  .toUpperCase()
  .regex(/^[A-Z0-9]{8}$/, 'Le code contient 8 lettres et chiffres.')

export const invitationCodeFormSchema = z.object({ code: invitationCodeSchema })
