import type { H3Event } from 'h3'

// Le compteur suit le compte et non l'adresse IP : il est commun à toutes les actions protégées par le mot de passe
export async function confirmPassword(event: H3Event, userId: string, password: string) {
  const limits = [{ key: `password:${userId}`, max: 5, windowMinutes: 15 }]
  reserveAttempt(event, limits)

  const [user] = await sql<{ passwordHash: string }[]>`
    SELECT password_hash
    FROM users
    WHERE id = ${userId} AND deleted_at IS NULL
  `

  if (!user || !await verifyPassword(user.passwordHash, password)) {
    const message = 'Ton mot de passe actuel est incorrect.'
    throw createError({ statusCode: 403, message, data: { currentPassword: [message] } })
  }
  // Seuls les échecs comptent
  releaseAttempt(limits)
}
