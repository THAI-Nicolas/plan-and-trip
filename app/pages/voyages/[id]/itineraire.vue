<script setup lang="ts">
const { data: trip } = useTrip()
const { data: steps, error } = useSteps()

const title = computed(() => {
  const count = steps.value?.length
  if (!count) return 'Itinéraire'
  return count > 1 ? `${count} étapes` : '1 étape'
})
</script>

<template>
  <div class="flex flex-col gap-8">
    <p
      v-if="trip?.description"
      class="max-w-prose whitespace-pre-line wrap-anywhere"
    >
      {{ trip.description }}
    </p>

    <section class="flex flex-col gap-4">
      <h2>{{ title }}</h2>
      <UAlert
        v-if="error"
        color="error"
        variant="subtle"
        role="alert"
        title="Les étapes ne s'affichent pas. Recharge la page."
      />
      <UEmpty
        v-else-if="steps?.length === 0"
        title="Pas encore d'étape."
      />
      <ItineraryStepList
        v-else
        :steps="steps"
      />
    </section>
  </div>
</template>
