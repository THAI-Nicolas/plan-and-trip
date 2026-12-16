import { FetchError } from 'ofetch'

export function getApiErrorMessage(error: unknown) {
  const message = error instanceof FetchError ? error.data?.message : undefined
  return typeof message === 'string' && message ? message : 'Une erreur est survenue. Réessaie dans un instant.'
}

// Le serveur range les messages par champ : { email: ['…'] }
export function getApiFieldErrors(error: unknown) {
  const fields: Record<string, string[]> = error instanceof FetchError ? error.data?.data ?? {} : {}
  return Object.entries(fields).flatMap(([name, [message]]) => message ? [{ name, message }] : [])
}
