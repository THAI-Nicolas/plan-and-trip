import type { EmailChangeInput, PasswordChangeInput, ProfileInput } from '#shared/types/profile'

export function useProfile() {
  const request = useFetch('/api/profile', { key: 'profile' })

  // Le nom, l'adresse e-mail et la photo sont aussi affichés dans le menu du compte
  const refreshCurrentUser = () => refreshNuxtData('current-user')

  async function updateProfile(input: ProfileInput) {
    request.data.value = await $fetch('/api/profile', { method: 'PATCH', body: input })
    await refreshCurrentUser()
  }

  async function changeEmail(input: EmailChangeInput) {
    await $fetch('/api/profile/email', { method: 'PUT', body: input })
    await refreshCurrentUser()
  }

  async function changePassword(input: PasswordChangeInput) {
    await $fetch('/api/profile/password', { method: 'PUT', body: input })
  }

  async function changeAvatar(photo: Blob) {
    await $fetch('/api/profile/avatar', { method: 'PUT', body: photo })
    await refreshCurrentUser()
  }

  async function removeAvatar() {
    await $fetch('/api/profile/avatar', { method: 'DELETE' })
    await refreshCurrentUser()
  }

  return { ...request, updateProfile, changeEmail, changePassword, changeAvatar, removeAvatar }
}
