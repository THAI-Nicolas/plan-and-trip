import { z } from 'zod'

export const invitationSchema = z.object({
  role: z.enum(['editor', 'viewer'], 'Choisis un rôle.')
})

export const invitationCodeSchema = z.string('Écris le code reçu.')
  .trim()
  .toUpperCase()
  .regex(/^[A-Z0-9]{8}$/, 'Le code contient 8 lettres et chiffres.')
