import type { TransactionSql } from 'postgres'

// À appeler dans la transaction qui ajoute le voyage : la ligne de l'utilisateur reste verrouillée jusqu'à la fin,
// donc deux créations simultanées ne peuvent pas dépasser la limite
export async function requireTripSlot(tx: TransactionSql, userId: string) {
  const [user] = await tx<[{ plan: Plan }]>`
    SELECT plan
    FROM users
    WHERE id = ${userId}
    FOR UPDATE
  `
  const [{ count }] = await tx<[{ count: number }]>`
    SELECT count(*)::integer AS count
    FROM trip_members
    WHERE user_id = ${userId} AND role = 'owner'
  `

  const limit = PLAN_TRIP_LIMITS[user.plan]
  if (count >= limit) {
    throw createError({
      statusCode: 403,
      message: `Tu as atteint la limite de ${limit} voyages du plan ${PLAN_LABELS[user.plan]}. Passe au plan Pro pour en créer d'autres.`
    })
  }
}

// À appeler dans la transaction qui ajoute le membre : le voyage reste verrouillé jusqu'à la fin,
// donc deux arrivées simultanées ne peuvent pas dépasser la limite
export async function requireMemberSlot(tx: TransactionSql, tripId: string) {
  await tx`SELECT id FROM trips WHERE id = ${tripId} FOR UPDATE`

  const [{ plan, count }] = await tx<[{ plan: Plan, count: number }]>`
    SELECT
      (SELECT plan FROM users JOIN trip_members ON user_id = users.id WHERE trip_id = ${tripId} AND role = 'owner') AS plan,
      (SELECT count(*)::integer FROM trip_members WHERE trip_id = ${tripId}) AS count
  `

  const limit = PLAN_MEMBER_LIMITS[plan]
  if (count >= limit) {
    throw createError({
      statusCode: 403,
      message: `Ce voyage a atteint la limite de ${limit} membres du plan ${PLAN_LABELS[plan]}. Son propriétaire peut passer au plan Pro.`
    })
  }
}
