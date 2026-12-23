import postgres from 'postgres'
import type { LoginInput, RegisterInput } from '#shared/types/auth'

const UNIQUE_VIOLATION = '23505'

function isUniqueViolation(error: unknown) {
  return error instanceof postgres.PostgresError && error.code === UNIQUE_VIOLATION
}

// Couleur de départ, modifiable ensuite dans le profil
function pickRandomColor() {
  return USER_COLORS[Math.floor(Math.random() * USER_COLORS.length)]!
}

export async function createUser({ displayName, email, password }: RegisterInput) {
  const passwordHash = await hashPassword(password)

  try {
    const [user] = await sql<[{ id: string, sessionVersion: number }]>`
      INSERT INTO users (email, password_hash, display_name, color)
      VALUES (${email}, ${passwordHash}, ${displayName}, ${pickRandomColor()})
      RETURNING id, session_version
    `
    return user
  } catch (error) {
    if (isUniqueViolation(error)) {
      throw createError({
        statusCode: 409,
        message: 'Un compte existe déjà avec cette adresse. Connecte-toi.'
      })
    }
    throw error
  }
}

export async function authenticateUser({ email, password }: LoginInput) {
  const [user] = await sql<{ id: string, sessionVersion: number, passwordHash: string }[]>`
    SELECT id, session_version, password_hash
    FROM users
    WHERE lower(email) = ${email} AND deleted_at IS NULL
  `

  // Sans compte, on hache quand même : le temps de réponse ne révèle pas si l'adresse est inscrite
  const isValid = user
    ? await verifyPassword(user.passwordHash, password)
    : await hashPassword(password).then(() => false)

  if (!user || !isValid) {
    throw createError({
      statusCode: 401,
      message: 'E-mail ou mot de passe incorrect.'
    })
  }
  return { id: user.id, sessionVersion: user.sessionVersion }
}

export async function updateEmail(userId: string, email: string) {
  try {
    await sql`
      UPDATE users
      SET email = ${email}, updated_at = now()
      WHERE id = ${userId} AND deleted_at IS NULL
    `
  } catch (error) {
    if (isUniqueViolation(error)) {
      const message = 'Un autre compte utilise déjà cette adresse.'
      throw createError({ statusCode: 409, message, data: { email: [message] } })
    }
    throw error
  }
}

// Changer session_version ferme toutes les sessions ouvertes du compte
export async function updatePassword(userId: string, password: string) {
  const passwordHash = await hashPassword(password)

  const [user] = await sql<[{ id: string, sessionVersion: number }]>`
    UPDATE users
    SET password_hash = ${passwordHash},
        session_version = session_version + 1,
        updated_at = now()
    WHERE id = ${userId} AND deleted_at IS NULL
    RETURNING id, session_version
  `
  return user
}
