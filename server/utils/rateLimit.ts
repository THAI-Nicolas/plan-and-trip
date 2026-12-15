import type { H3Event } from 'h3'

interface RateLimit {
  key: string
  max: number
  windowMinutes: number
}

const MINUTE = 60_000

const counters = new Map<string, { count: number, resetAt: number }>()

// Nginx remplace toujours X-Real-IP par la vraie adresse. X-Forwarded-For peut être falsifié par le visiteur.
export function getClientIp(event: H3Event) {
  return getRequestHeader(event, 'x-real-ip') ?? getRequestIP(event) ?? 'unknown'
}

// Compte la tentative avant de la traiter pour que des demandes simultanées ne passent pas toutes
export function reserveAttempt(event: H3Event, limits: RateLimit[], message = 'Trop de tentatives.') {
  const now = Date.now()
  for (const [key, counter] of counters) {
    if (counter.resetAt <= now) counters.delete(key)
  }

  const blockedUntil = Math.max(0, ...limits.map(({ key, max }) => {
    const counter = counters.get(key)
    return counter && counter.count >= max ? counter.resetAt : 0
  }))

  if (blockedUntil) {
    const minutes = Math.ceil((blockedUntil - now) / MINUTE)
    setResponseHeader(event, 'Retry-After', Math.ceil((blockedUntil - now) / 1000))
    throw createError({
      statusCode: 429,
      message: `${message} Réessaie dans ${minutes} ${minutes > 1 ? 'minutes' : 'minute'}.`
    })
  }

  for (const { key, windowMinutes } of limits) {
    const counter = counters.get(key) ?? { count: 0, resetAt: now + windowMinutes * MINUTE }
    counter.count++
    counters.set(key, counter)
  }
}

export function releaseAttempt(limits: RateLimit[]) {
  for (const { key } of limits) {
    const counter = counters.get(key)
    if (counter && counter.count > 0) counter.count--
  }
}
