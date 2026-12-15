import postgres from 'postgres'
import type { RegisterInput } from '#shared/types/auth'

const UNIQUE_VIOLATION = '23505'

export async function createUser({ displayName, email, password }: RegisterInput) {
  const passwordHash = await hashPassword(password)

  try {
    const [user] = await sql<[{ id: string, sessionVersion: number }]>`
      INSERT INTO users (email, password_hash, display_name)
      VALUES (${email}, ${passwordHash}, ${displayName})
      RETURNING id, session_version
    `
    return user
  } catch (error) {
    if (error instanceof postgres.PostgresError && error.code === UNIQUE_VIOLATION) {
      throw createError({
        statusCode: 409,
        message: 'Un compte existe déjà avec cette adresse. Connecte-toi.'
      })
    }
    throw error
  }
}
