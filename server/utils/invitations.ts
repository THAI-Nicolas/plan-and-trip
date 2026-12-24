import { randomInt } from 'node:crypto'
import type { Invitation, InvitationInput } from '#shared/types/invitation'

// Sans I, L, O, 0 ni 1, faciles à confondre quand on recopie un code
const CODE_CHARACTERS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'
const CODE_LENGTH = 8

const createCode = () => Array.from({ length: CODE_LENGTH }, () => CODE_CHARACTERS[randomInt(CODE_CHARACTERS.length)]).join('')

const getInvitationColumns = (userId: string) => sql`
  id, code, role, expires_at, created_by = ${userId} AS is_mine
`

export function getActiveInvitations(tripId: string, userId: string) {
  return sql<Invitation<Date>[]>`
    SELECT ${getInvitationColumns(userId)}
    FROM trip_invitations
    WHERE trip_id = ${tripId} AND revoked_at IS NULL AND expires_at > now()
    ORDER BY created_at DESC
  `
}

export function createInvitation(tripId: string, userId: string, { role }: InvitationInput) {
  return sql.begin(async (tx) => {
    await requireMemberSlot(tx, tripId)

    const [invitation] = await tx<[Invitation<Date>]>`
      INSERT INTO trip_invitations (trip_id, created_by, code, role)
      VALUES (${tripId}, ${userId}, ${createCode()}, ${role})
      RETURNING ${getInvitationColumns(userId)}
    `
    return invitation
  })
}
