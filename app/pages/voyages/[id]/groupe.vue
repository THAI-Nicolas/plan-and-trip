<script setup lang="ts">
import type { Invitation } from '#shared/types/invitation'
import type { MemberRoleInput } from '#shared/types/member'
import type { TripMember } from '#shared/types/trip'

useHead({ title: 'Groupe du voyage' })

const { data: trip } = useTrip()
const { data: user } = useCurrentUser()

const canInvite = computed(() => !!trip.value && canDo(trip.value.role, 'invite'))
const canRevokeAll = computed(() => !!trip.value && canDo(trip.value.role, 'revokeAnyInvitation'))
const { data: invitations, error, createInvitation, revokeInvitation } = useInvitations(canInvite)
const { updateMemberRole, excludeMember, transferTrip } = useMembers()
const toast = useToast()

const isInviting = ref(false)
const { item: revokedInvitation, isOpen: isRevoking, open: openRevocation } = usePanel<Invitation>()
const { item: excludedMember, isOpen: isExcluding, open: openExclusion } = usePanel<TripMember>()
const { item: nextOwner, isOpen: isTransferring, open: openTransfer } = usePanel<TripMember>()
const members = computed(() => trip.value?.members ?? [])
const memberLimit = computed(() => PLAN_MEMBER_LIMITS[trip.value?.ownerPlan ?? 'free'])
const isFull = computed(() => members.value.length >= memberLimit.value)
const title = computed(() => {
  const count = members.value.length
  return memberLimit.value === Infinity ? `${count} membres` : `${count}/${memberLimit.value} membres`
})

async function onChangeRole(member: TripMember, role: MemberRoleInput['role']) {
  try {
    await updateMemberRole(member, role)
    toast.add({ title: 'Rôle enregistré.', color: 'success' })
  } catch (error) {
    toast.add({ title: getApiErrorMessage(error), color: 'error' })
  }
}
</script>

<template>
  <div class="flex flex-col gap-8">
    <UEmpty
      v-if="members.length === 1"
      title="Tu voyages seul pour l'instant."
      :actions="[{ label: 'Inviter quelqu\'un', size: 'lg', onClick: () => { isInviting = true } }]"
    />
    <section
      v-else
      class="flex max-w-2xl flex-col gap-4"
    >
      <div class="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
        <div class="flex flex-col gap-1">
          <h2>{{ title }}</h2>
          <p
            v-if="isFull && canInvite"
            class="text-muted"
          >
            {{ trip?.role === 'owner' ? 'Passe au plan Pro pour inviter d\'autres personnes.' : 'Le propriétaire peut passer au plan Pro pour agrandir le groupe.' }}
          </p>
        </div>
        <UButton
          v-if="canInvite"
          size="lg"
          label="Inviter quelqu'un"
          :disabled="isFull"
          @click="isInviting = true"
        />
      </div>
      <GroupMemberList
        v-if="trip"
        :members="members"
        :current-user-id="user?.id"
        :current-role="trip.role"
        @change-role="onChangeRole"
        @transfer="openTransfer"
        @exclude="openExclusion"
      />
    </section>

    <UAlert
      v-if="error"
      color="error"
      variant="subtle"
      role="alert"
      title="Les liens d'invitation ne s'affichent pas. Recharge la page."
    />
    <section
      v-else-if="invitations?.length"
      class="flex max-w-2xl flex-col gap-4"
    >
      <h2>Liens d'invitation</h2>
      <GroupInvitationList
        :invitations="invitations"
        :can-revoke-all="canRevokeAll"
        @revoke="openRevocation"
      />
    </section>

    <GroupMemberExcludeModal
      v-if="excludedMember"
      v-model:open="isExcluding"
      :member="excludedMember"
      :exclude="excludeMember"
    />
    <GroupTransferModal
      v-if="nextOwner"
      v-model:open="isTransferring"
      :member="nextOwner"
      :transfer="transferTrip"
    />
    <GroupInviteSlideover
      v-if="canInvite"
      v-model:open="isInviting"
      :create="createInvitation"
    />
    <GroupInvitationRevokeModal
      v-if="revokedInvitation"
      v-model:open="isRevoking"
      :invitation="revokedInvitation"
      :revoke="revokeInvitation"
    />
  </div>
</template>
