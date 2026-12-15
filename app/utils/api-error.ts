import { FetchError } from 'ofetch'

export function getApiErrorMessage(error: unknown) {
  const message = error instanceof FetchError ? error.data?.message : undefined
  return typeof message === 'string' && message ? message : 'Une erreur est survenue. Réessaie dans un instant.'
}
