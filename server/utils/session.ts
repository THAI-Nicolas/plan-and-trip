import type { H3Event } from 'h3'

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
