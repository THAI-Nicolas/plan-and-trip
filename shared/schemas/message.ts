import { z } from 'zod'

export const MESSAGE_MAX_LENGTH = 1000

export const messageSchema = z.object({
  content: z
    .string('Écris un message.')
    .trim()
    .min(1, 'Écris un message.')
    .max(MESSAGE_MAX_LENGTH, `Le message ne peut pas dépasser ${MESSAGE_MAX_LENGTH} caractères.`)
})
