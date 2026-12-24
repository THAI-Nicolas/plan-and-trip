<script setup lang="ts">
useHead({ title: 'Mes voyages' })

const { data: trips, error, tripLimit, ownedCount, createTrip, joinTrip } = useTrips()

const isCreating = ref(false)
const isJoining = ref(false)
const isLimitReached = computed(() => ownedCount.value >= tripLimit.value)
const counter = computed(() => {
  if (!ownedCount.value || tripLimit.value === Infinity) return null
  const text = `${ownedCount.value}/${tripLimit.value} voyages créés`
  return isLimitReached.value ? `${text}. Passe au plan Pro pour en créer d'autres.` : text
})
const isEmpty = computed(() => trips.value?.length === 0)
</script>

<template>
  <div class="flex flex-col gap-8">
    <div class="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
      <div class="flex flex-col gap-1">
        <h1>Mes voyages</h1>
        <p
          v-if="counter"
          class="text-muted"
        >
          {{ counter }}
        </p>
      </div>
      <div
        v-if="!isEmpty"
        class="flex flex-wrap gap-3"
      >
        <UButton
          size="lg"
          color="neutral"
          variant="outline"
          label="Rejoindre avec un code"
          @click="isJoining = true"
        />
        <UButton
          size="lg"
          label="Créer un voyage"
          :disabled="isLimitReached"
          @click="isCreating = true"
        />
      </div>
    </div>

    <UAlert
      v-if="error"
      color="error"
      variant="subtle"
      role="alert"
      title="Tes voyages ne s'affichent pas. Recharge la page."
    />
    <UEmpty
      v-else-if="isEmpty"
      title="Tu n'as pas encore de voyage."
      :actions="[
        { label: 'Créer un voyage', size: 'lg', onClick: () => { isCreating = true } },
        { label: 'Rejoindre avec un code', size: 'lg', color: 'neutral', variant: 'outline', onClick: () => { isJoining = true } }
      ]"
    />
    <TripList
      v-else
      :trips="trips"
    />

    <TripCreateSlideover
      v-model:open="isCreating"
      :save="createTrip"
    />
    <TripJoinSlideover
      v-model:open="isJoining"
      :join="joinTrip"
    />
  </div>
</template>
