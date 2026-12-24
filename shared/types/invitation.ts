import type { z } from 'zod'
import type { invitationCodeFormSchema, invitationSchema } from '../schemas/invitation'
import type { TripCover } from '../utils/covers'

export type InvitationInput = z.output<typeof invitationSchema>
export type InvitationCodeInput = z.output<typeof invitationCodeFormSchema>

// Les dates sont des objets côté serveur, puis du texte une fois reçues par la page
export interface Invitation<DateValue = string> {
  id: string
  code: string
  role: InvitationInput['role']
  expiresAt: DateValue
  isMine: boolean
}

// Ce qu'une personne invitée voit du voyage avant de le rejoindre
export interface InvitationPreview {
  tripId: string
  tripName: string
  cover: TripCover
  inviterName: string
  memberCount: number
  role: InvitationInput['role']
  isMember: boolean
}
