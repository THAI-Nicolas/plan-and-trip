import { randomInt } from 'node:crypto'
import type { H3Event } from 'h3'
import { invitationCodeSchema } from '#shared/schemas/invitation'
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

export async function revokeInvitation(tripId: string, invitationId: string | undefined, userId: string, role: TripRole) {
  const [invitation] = invitationId
    ? await sql<{ id: string, createdBy: string }[]>`
        SELECT id, created_by
        FROM trip_invitations
        WHERE id = ${invitationId} AND trip_id = ${tripId} AND revoked_at IS NULL
      `
    : []

  if (!invitation) throw createError({ statusCode: 404, message: 'Ce lien est déjà désactivé.' })
  if (invitation.createdBy !== userId && !canDo(role, 'revokeAnyInvitation')) {
    throw createError({ statusCode: 403, message: 'Tu peux désactiver seulement les liens que tu as créés.' })
  }

  await sql`UPDATE trip_invitations SET revoked_at = now() WHERE id = ${invitation.id}`
}

export async function requireInvitation(event: H3Event, userId: string) {
  const limits = [{ key: `invitation:${userId}`, max: 20, windowMinutes: 15 }]
  reserveAttempt(event, limits)

  const code = invitationCodeSchema.safeParse(getRouterParam(event, 'code')).data
  const [invitation] = code
    ? await sql<{ tripId: string, role: InvitationInput['role'], isRevoked: boolean, isExpired: boolean }[]>`
        SELECT trip_id, role, revoked_at IS NOT NULL AS is_revoked, expires_at <= now() AS is_expired
        FROM trip_invitations
        WHERE code = ${code}
      `
    : []

  if (!invitation) throw createError({ statusCode: 404, message: 'Aucune invitation ne correspond à ce code. Vérifie-le.' })
  // Seuls les codes inconnus comptent : la limite sert à empêcher de les deviner
  releaseAttempt(limits)

  if (invitation.isRevoked) {
    throw createError({ statusCode: 410, message: 'Ce lien a été désactivé. Demande un nouveau lien à un membre du voyage.' })
  }
  if (invitation.isExpired) {
    throw createError({ statusCode: 410, message: 'Ce lien a expiré. Demande un nouveau lien à un membre du voyage.' })
  }
  return { tripId: invitation.tripId, role: invitation.role }
}

export async function joinTrip(userId: string, { tripId, role }: Awaited<ReturnType<typeof requireInvitation>>) {
  await sql.begin(async (tx) => {
    const [member] = await tx`SELECT role FROM trip_members WHERE trip_id = ${tripId} AND user_id = ${userId}`
    if (member) throw createError({ statusCode: 409, message: 'Tu fais déjà partie de ce voyage.' })

    await requireMemberSlot(tx, tripId)
    // Une demande identique a pu passer pendant l'attente du verrou
    await tx`
      INSERT INTO trip_members (trip_id, user_id, role)
      VALUES (${tripId}, ${userId}, ${role})
      ON CONFLICT DO NOTHING
    `
  })
}
