import type { H3Event } from 'h3'
import type { TransactionSql } from 'postgres'
import type { MemberRoleInput } from '#shared/types/member'

function createMemberNotFoundError() {
  return createError({ statusCode: 404, message: 'Cette personne ne fait plus partie du voyage. Recharge la page.' })
}

export function readMemberId(event: H3Event) {
  const memberId = readUuidParam(event, 'memberId')
  if (!memberId) throw createMemberNotFoundError()
  return memberId
}

// Le verrou sur le voyage fait passer les changements de rôle, les départs et les arrivées un par un
async function lockMembers(tx: TransactionSql, tripId: string) {
  await tx`SELECT id FROM trips WHERE id = ${tripId} FOR UPDATE`
  return tx<{ id: string, role: TripRole }[]>`
    SELECT user_id AS id, role
    FROM trip_members
    WHERE trip_id = ${tripId}
    ORDER BY joined_at, user_id
  `
}

async function requireManageableMember(tx: TransactionSql, tripId: string, userId: string, memberId: string) {
  const members = await lockMembers(tx, tripId)
  const user = members.find(({ id }) => id === userId)
  const member = members.find(({ id }) => id === memberId)

  if (!member) throw createMemberNotFoundError()
  if (!user || !canManageMember(user.role, member.role)) {
    throw createError({ statusCode: 403, message: 'Ton rôle dans ce voyage ne permet pas cette action.' })
  }
}

export async function updateMemberRole(tripId: string, userId: string, memberId: string, { role }: MemberRoleInput) {
  await sql.begin(async (tx) => {
    await requireManageableMember(tx, tripId, userId, memberId)

    await tx`UPDATE trip_members SET role = ${role} WHERE trip_id = ${tripId} AND user_id = ${memberId}`
    if (role === 'viewer') await revokeMemberInvitations(tx, tripId, memberId)
  })
}

// Ses messages, tâches partagées et dépenses partagées restent dans le voyage. Ses dépenses personnelles partent avec la ligne
async function removeMember(tx: TransactionSql, tripId: string, userId: string) {
  await revokeMemberInvitations(tx, tripId, userId)
  await tx`DELETE FROM todos WHERE trip_id = ${tripId} AND author_id = ${userId} AND visibility = 'private'`
  await tx`DELETE FROM trip_members WHERE trip_id = ${tripId} AND user_id = ${userId}`
}

export async function excludeMember(tripId: string, userId: string, memberId: string) {
  await sql.begin(async (tx) => {
    await requireManageableMember(tx, tripId, userId, memberId)
    await removeMember(tx, tripId, memberId)
  })
}
