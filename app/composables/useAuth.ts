import type { LoginInput, RegisterInput } from '#shared/types/auth'

export function useAuth() {
  const { fetch: refreshSession } = useUserSession()

  async function login(input: LoginInput) {
    await $fetch('/api/auth/login', { method: 'POST', body: input })
    await refreshSession()
  }

  async function register(input: RegisterInput) {
    await $fetch('/api/auth/register', { method: 'POST', body: input })
    await refreshSession()
  }

  async function logout() {
    await $fetch('/api/auth/logout', { method: 'POST' })
    await refreshSession()
    await navigateTo('/')
    // Les données du compte ne doivent pas rester en mémoire pour la personne suivante
    clearNuxtData()
    clearNuxtState('trip-draft')
  }

  return { login, register, logout }
}
