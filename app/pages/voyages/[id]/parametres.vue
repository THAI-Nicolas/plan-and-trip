<script setup lang="ts">
useHead({ title: 'Paramètres du voyage' })

const { data: trip, refresh, updateTrip, deleteTrip } = useTrip()

// Le voyage déjà en mémoire a pu être modifié par un autre membre depuis
onMounted(() => refresh())
</script>

<template>
  <div
    v-if="trip && canDo(trip.role, 'updateTrip')"
    class="divide-y divide-default border-t border-default"
  >
    <UiFormSection title="Informations">
      <TripSettingsForm
        :trip="trip"
        :save="updateTrip"
      />
    </UiFormSection>
    <UiFormSection
      v-if="canDo(trip.role, 'deleteTrip')"
      title="Suppression"
    >
      <TripDeleteModal
        :trip="trip"
        :remove="deleteTrip"
      />
    </UiFormSection>
  </div>
  <UEmpty
    v-else
    title="Seuls le propriétaire et les éditeurs peuvent modifier ce voyage."
  />
</template>
