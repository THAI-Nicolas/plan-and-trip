const DEFAULT_PATH = '/voyages'

// N'accepte qu'une adresse du site : un lien piégé ne doit pas envoyer ailleurs après la connexion
export function getReturnPath(value: unknown) {
  if (typeof value !== 'string' || !value.startsWith('/')) return DEFAULT_PATH

  const base = 'http://site.invalid'
  const url = URL.canParse(value, base) ? new URL(value, base) : null
  if (url?.origin !== base || url.pathname.startsWith('//')) return DEFAULT_PATH

  return url.pathname + url.search + url.hash
}

export function isInvitationReturn(value: unknown) {
  return getReturnPath(value).startsWith('/invitation/')
}
