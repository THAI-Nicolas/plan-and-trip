<script setup lang="ts">
useHead({ title: 'Mes voyages' })

const { data: trips, error } = useTrips()
const { data: user } = useCurrentUser()

// Seuls les voyages dont on est propriétaire comptent dans la limite du plan
const ownedCount = computed(() => {
  const limit = user.value ? PLAN_TRIP_LIMITS[user.value.plan] : Infinity
  if (!trips.value?.length || limit === Infinity) return null
  return `${trips.value.filter(trip => trip.role === 'owner').length}/${limit} voyages créés`
})
</script>

<template>
  <div class="flex flex-col gap-8">
    <div class="flex flex-col gap-1">
      <h1>Mes voyages</h1>
      <p
        v-if="ownedCount"
        class="text-sm text-muted"
      >
        {{ ownedCount }}
      </p>
    </div>

    <UAlert
      v-if="error"
      color="error"
      variant="subtle"
      role="alert"
      title="Tes voyages ne s'affichent pas. Recharge la page."
    />
    <TripList
      v-else-if="!trips || trips.length"
      :trips="trips"
    />
    <UEmpty
      v-else
      title="Tu n'as pas encore de voyage."
    />
  </div>
</template>
