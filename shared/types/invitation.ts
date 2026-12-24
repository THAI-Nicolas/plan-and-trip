import type { z } from 'zod'
import type { invitationSchema } from '../schemas/invitation'

export type InvitationInput = z.output<typeof invitationSchema>

// Les dates sont des objets côté serveur, puis du texte une fois reçues par la page
export interface Invitation<DateValue = string> {
  id: string
  code: string
  role: InvitationInput['role']
  expiresAt: DateValue
  isMine: boolean
}
