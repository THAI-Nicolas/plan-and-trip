import type { ProfileInput } from '#shared/types/profile'

export function useProfile() {
  const request = useFetch('/api/profile', { key: 'profile' })

  async function updateProfile(input: ProfileInput) {
    request.data.value = await $fetch('/api/profile', { method: 'PATCH', body: input })
    // Le nom est aussi affiché dans le menu du compte
    await refreshNuxtData('current-user')
  }

  return { ...request, updateProfile }
}
