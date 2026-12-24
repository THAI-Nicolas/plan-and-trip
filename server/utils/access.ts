import type { H3Event } from 'h3'

export function createRoleError() {
  return createError({ statusCode: 403, message: 'Ton rôle dans ce voyage ne permet pas cette action.' })
}

// À appeler après requireUser dans chaque route /api/trips/[id]. Sans action, il suffit d'être membre.
export async function requireTripAccess(event: H3Event, userId: string, action?: TripAction) {
  const tripId = readUuidParam(event, 'id')

  const [member] = tripId
    ? await sql<{ role: TripRole }[]>`
        SELECT role
        FROM trip_members
        WHERE trip_id = ${tripId} AND user_id = ${userId}
      `
    : []

  // Même réponse dans tous les cas, pour ne pas révéler qu'un voyage existe
  if (!tripId || !member) {
    throw createError({ statusCode: 404, message: 'Ce voyage n\'existe pas, ou tu n\'en fais pas partie.' })
  }

  if (action && !canDo(member.role, action)) throw createRoleError()
  return { tripId, role: member.role }
}
