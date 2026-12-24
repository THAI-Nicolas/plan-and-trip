<script setup lang="ts">
const { data: trip } = useTrip()
const { data: steps, error, createStep } = useSteps()

const isAdding = ref(false)
const canEdit = computed(() => !!trip.value && canDo(trip.value.role, 'updateItinerary'))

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

    <section class="flex max-w-2xl flex-col gap-4">
      <div class="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <h2>{{ title }}</h2>
        <UButton
          v-if="canEdit && steps?.length"
          size="lg"
          label="Ajouter une étape"
          @click="isAdding = true"
        />
      </div>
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
        :actions="canEdit ? [{ label: 'Ajouter une étape', size: 'lg', onClick: () => { isAdding = true } }] : []"
      />
      <ItineraryStepList
        v-else
        :steps="steps"
      />
    </section>

    <ItineraryStepSlideover
      v-if="canEdit"
      v-model:open="isAdding"
      :save="createStep"
    />
  </div>
</template>
