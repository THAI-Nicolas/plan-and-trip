export function useCurrentUser() {
  return useFetch('/api/auth/me', { key: 'current-user' })
}
