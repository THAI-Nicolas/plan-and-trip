import type { MemberRoleInput } from '#shared/types/member'
import type { TripMember } from '#shared/types/trip'

export function useMembers() {
  const tripPath = `/api/trips/${useRoute().params.id}`

  // Un changement de membre peut aussi désactiver ses liens d'invitation
  const refreshGroup = () => refreshNuxtData([tripPath, `${tripPath}/invitations`])

  async function updateMemberRole({ id }: TripMember, role: MemberRoleInput['role']) {
    await $fetch(`${tripPath}/members/${id}`, { method: 'PATCH', body: { role } })
    await refreshGroup()
  }

  async function excludeMember({ id }: TripMember) {
    await $fetch(`${tripPath}/members/${id}`, { method: 'DELETE' })
    await refreshGroup()
  }

  async function transferTrip({ id }: TripMember) {
    await $fetch(`${tripPath}/owner`, { method: 'PUT', body: { memberId: id } })
    await refreshGroup()
  }

  return { updateMemberRole, excludeMember, transferTrip }
}
