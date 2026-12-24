import type { InvitationPreview } from '#shared/types/invitation'

// L'invitation de la page affichée
export function useInvitation() {
  const path = `/api/invitations/${useRoute().params.code}`
  const request = useFetch<InvitationPreview>(path, { key: path })

  function joinTrip() {
    return $fetch<{ tripId: string }>(`${path}/join`, { method: 'POST' })
  }

  return { ...request, joinTrip }
}
