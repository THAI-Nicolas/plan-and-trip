<script setup lang="ts">
useHead({ title: 'Invitation' })

const { joinTrip, ...request } = useInvitation()
const { data: invitation, error } = await request

const requestEvent = useRequestEvent()
if (requestEvent && error.value?.statusCode) setResponseStatus(requestEvent, error.value.statusCode)
</script>

<template>
  <GroupInvitationPreview
    v-if="invitation"
    :invitation="invitation"
    :join="joinTrip"
  />
  <UEmpty
    v-else
    :as="{ title: 'h1' }"
    :title="getApiErrorMessage(error)"
    :actions="[{ label: 'Voir mes voyages', size: 'lg', to: '/voyages' }]"
  />
</template>
