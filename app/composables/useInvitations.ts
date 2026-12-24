import type { Invitation, InvitationInput } from '#shared/types/invitation'

export function useInvitations(enabled: MaybeRefOrGetter<boolean>) {
  const path = `/api/trips/${useRoute().params.id}/invitations`
  const request = useFetch<Invitation[]>(path, { key: path, enabled })

  async function createInvitation(input: InvitationInput) {
    const invitation = await $fetch<Invitation>(path, { method: 'POST', body: input })
    await request.refresh()
    return invitation
  }

  return { ...request, createInvitation }
}
