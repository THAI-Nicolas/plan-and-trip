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
  if (!user || !canManageMember(user.role, member.role)) throw createRoleError()
  return { userRole: user.role }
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

export async function transferTrip(tripId: string, userId: string, memberId: string) {
  await sql.begin(async (tx) => {
    const { userRole } = await requireManageableMember(tx, tripId, userId, memberId)
    // Le rôle a pu changer pendant l'attente du verrou
    if (!canDo(userRole, 'transferTrip')) throw createRoleError()

    // Dans cet ordre : la base refuse deux propriétaires, même un instant
    await tx`UPDATE trip_members SET role = 'editor' WHERE trip_id = ${tripId} AND user_id = ${userId}`
    await tx`UPDATE trip_members SET role = 'owner' WHERE trip_id = ${tripId} AND user_id = ${memberId}`
  })
}

export async function leaveTrip(tripId: string, userId: string) {
  await sql.begin(async (tx) => {
    const members = await lockMembers(tx, tripId)
    const isOwner = members.some(({ id, role }) => id === userId && role === 'owner')
    await removeMember(tx, tripId, userId)
    if (!isOwner) return

    const nextOwner = getNextOwner(members)
    if (nextOwner) {
      await tx`UPDATE trip_members SET role = 'owner' WHERE trip_id = ${tripId} AND user_id = ${nextOwner.id}`
    } else {
      await tx`DELETE FROM trips WHERE id = ${tripId}`
    }
  })
}
