import type { H3Event } from 'h3'
import type { RequestEvent } from 'nuxt/server'
import type { CurrentUser } from '#shared/types/auth'

interface SessionUser {
  id: string
  sessionVersion: number
}

export function startUserSession(event: H3Event, user: SessionUser) {
  return replaceUserSession(event, {
    user: { id: user.id },
    secure: { sessionVersion: user.sessionVersion }
  })
}

// À appeler en premier dans chaque route privée
export async function requireUser(event: H3Event | RequestEvent) {
  const { user: sessionUser, secure } = await getUserSession(event)

  if (!sessionUser || !secure) {
    throw createError({ statusCode: 401, message: 'Connecte-toi pour continuer.' })
  }

  const [user] = await sql<CurrentUser[]>`
    SELECT id, email, display_name, avatar_filename, color, plan
    FROM users
    WHERE id = ${sessionUser.id}
      AND session_version = ${secure.sessionVersion}
      AND deleted_at IS NULL
  `

  if (!user) {
    await clearUserSession(event)
    throw createError({ statusCode: 401, message: 'Ta session a expiré. Reconnecte-toi.' })
  }
  return user
}
