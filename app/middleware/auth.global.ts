const PUBLIC_PAGES = [
  'index', 'connexion', 'inscription', 'mot-de-passe-oublie',
  'mentions-legales', 'confidentialite', 'conditions'
]
const GUEST_PAGES = ['connexion', 'inscription']

export default defineNuxtRouteMiddleware((to) => {
  const { loggedIn } = useUserSession()
  const page = String(to.name)

  if (loggedIn.value) {
    return GUEST_PAGES.includes(page)
      ? navigateTo(getReturnPath(to.query.retour), { replace: true })
      : undefined
  }

  const isUnknownPage = to.matched.length === 0
  if (isUnknownPage || PUBLIC_PAGES.includes(page)) return

  return navigateTo({ path: '/connexion', query: { retour: to.fullPath } })
})
