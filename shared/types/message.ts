import type { z } from 'zod'
import type { messageSchema } from '../schemas/message'

export type MessageInput = z.output<typeof messageSchema>

// Les dates sont des objets côté serveur, puis du texte une fois reçues par la page
export interface Message<DateValue = string> {
  id: string
  content: string
  sentAt: DateValue
  authorId: string
  // Lu dans le compte : la personne a pu quitter le voyage depuis
  authorName: string
}
