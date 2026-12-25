import type { Invitation, InvitationInput } from '#shared/types/invitation'

const useInvitationsPath = () => `/api/trips/${useRoute().params.id}/invitations`

// À part, pour inviter depuis l'en-tête sans charger la liste des liens
export function useCreateInvitation() {
  const path = useInvitationsPath()

  return async (input: InvitationInput) => {
    const invitation = await $fetch<Invitation>(path, { method: 'POST', body: input })
    await refreshNuxtData(path)
    return invitation
  }
}

export function useInvitations(enabled: MaybeRefOrGetter<boolean>) {
  const path = useInvitationsPath()
  const request = useFetch<Invitation[]>(path, { key: path, enabled })
  const createInvitation = useCreateInvitation()

  async function revokeInvitation({ id }: Invitation) {
    await $fetch(`${path}/${id}`, { method: 'DELETE' })
    await request.refresh()
  }

  return { ...request, createInvitation, revokeInvitation }
}
