<script setup lang="ts">
useHead({ title: 'Groupe du voyage' })

const { data: trip } = useTrip()
const { data: user } = useCurrentUser()

const members = computed(() => trip.value?.members ?? [])
const memberLimit = computed(() => PLAN_MEMBER_LIMITS[trip.value?.ownerPlan ?? 'free'])
const title = computed(() => {
  const count = members.value.length
  return memberLimit.value === Infinity ? `${count} membres` : `${count}/${memberLimit.value} membres`
})
</script>

<template>
  <UEmpty
    v-if="members.length === 1"
    title="Tu voyages seul pour l'instant."
  />
  <section
    v-else
    class="flex max-w-2xl flex-col gap-4"
  >
    <h2>{{ title }}</h2>
    <GroupMemberList
      :members="members"
      :current-user-id="user?.id"
    />
  </section>
</template>
