import { FetchError } from 'ofetch'

// useFetch range l'erreur reçue dans une NuxtError, $fetch la laisse telle quelle
export function getApiErrorMessage(error: unknown) {
  const { message } = (isNuxtError<{ message?: unknown }>(error) || error instanceof FetchError ? error.data : null) ?? {}
  return typeof message === 'string' && message ? message : 'Une erreur est survenue. Réessaie dans un instant.'
}

// Le serveur range les messages par champ : { email: ['…'] }
export function getApiFieldErrors(error: unknown) {
  const fields: Record<string, string[]> = error instanceof FetchError ? error.data?.data ?? {} : {}
  return Object.entries(fields).flatMap(([name, [message]]) => message ? [{ name, message }] : [])
}
