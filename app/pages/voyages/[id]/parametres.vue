<script setup lang="ts">
useHead({ title: 'Paramètres du voyage' })

const { data: trip, refresh, updateTrip, deleteTrip, leaveTrip } = useTrip()

// Le voyage déjà en mémoire a pu être modifié par un autre membre depuis
onMounted(() => refresh())

const isGroup = computed(() => !!trip.value && trip.value.members.length > 1)
</script>

<template>
  <div
    v-if="trip"
    class="divide-y divide-default border-t border-default"
  >
    <UiFormSection
      v-if="canDo(trip.role, 'updateTrip')"
      title="Informations"
    >
      <TripSettingsForm
        :trip="trip"
        :save="updateTrip"
      />
    </UiFormSection>
    <UiFormSection
      v-if="isGroup"
      title="Ta participation"
    >
      <TripLeaveModal
        :trip="trip"
        :leave="leaveTrip"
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
</template>
