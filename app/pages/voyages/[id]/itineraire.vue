<script setup lang="ts">
import type { Activity, ActivityInput } from '#shared/types/activity'
import type { Step, StepInput } from '#shared/types/step'
import type { Transport, TransportInput } from '#shared/types/transport'

const { data: trip } = useTrip()
const { data: steps, error: stepsError, createStep, updateStep, loadLinkedItems, deleteStep, reorderSteps } = useSteps()
const { data: transports, error: transportsError, createTransport, updateTransport, deleteTransport } = useTransports()
const { data: activities, error: activitiesError, createActivity, updateActivity, deleteActivity } = useActivities()

const isAdding = ref(false)
const { item: editedStep, isOpen: isEditing, open: openEditing } = usePanel<Step>()
const { item: deletedStep, isOpen: isDeleting, open: openDeletion } = usePanel<Step>()
const { item: activityStep, isOpen: isAddingActivity, open: openActivityAdding } = usePanel<Step>()
const { item: editedActivity, isOpen: isEditingActivity, open: openActivityEditing } = usePanel<Activity>()
const { item: deletedActivity, isOpen: isDeletingActivity, open: openActivityDeletion } = usePanel<Activity>()
const { item: transportOrigin, isOpen: isAddingTransport, open: openTransportAdding } = usePanel<Step>()
const { item: editedTransport, isOpen: isEditingTransport, open: openTransportEditing } = usePanel<Transport>()
const { item: deletedTransport, isOpen: isDeletingTransport, open: openTransportDeletion } = usePanel<Transport>()
const canEdit = computed(() => !!trip.value && canDo(trip.value.role, 'updateItinerary'))

// Seul le jour est repris : l'heure de départ d'un lieu n'est pas l'heure d'arrivée au suivant
const nextArrivalDay = computed(() => {
  const lastStep = steps.value?.at(-1)
  return lastStep?.departureAt ? getLocalDay(lastStep.departureAt, lastStep.timezone) : null
})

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
        v-if="stepsError || transportsError || activitiesError"
        color="error"
        variant="subtle"
        role="alert"
        title="L'itinéraire ne s'affiche pas. Recharge la page."
      />
      <UEmpty
        v-else-if="steps?.length === 0"
        title="Pas encore d'étape."
        :actions="canEdit ? [{ label: 'Ajouter une étape', size: 'lg', onClick: () => { isAdding = true } }] : []"
      />
      <ItineraryStepList
        v-else
        :steps="transports && activities && steps"
        :transports="transports"
        :activities="activities"
        :editable="canEdit"
        :reorder="reorderSteps"
        @edit="openEditing"
        @delete="openDeletion"
        @add-activity="openActivityAdding"
        @edit-activity="openActivityEditing"
        @delete-activity="openActivityDeletion"
        @add-transport="openTransportAdding"
        @edit-transport="openTransportEditing"
        @delete-transport="openTransportDeletion"
      />
    </section>

    <ItineraryStepSlideover
      v-if="canEdit"
      v-model:open="isAdding"
      :suggested-arrival="nextArrivalDay"
      :save="createStep"
    />
    <ItineraryStepSlideover
      v-if="canEdit && editedStep"
      v-model:open="isEditing"
      :step="editedStep"
      :save="(input: StepInput) => updateStep(editedStep!, input)"
    />
    <!-- La clé évite d'afficher la liste d'une étape, encore en chargement, pour une autre -->
    <ItineraryStepDeleteModal
      v-if="canEdit && deletedStep"
      :key="deletedStep.id"
      v-model:open="isDeleting"
      :step="deletedStep"
      :load-linked-items="loadLinkedItems"
      :remove="deleteStep"
    />
    <ItineraryActivitySlideover
      v-if="canEdit && steps && activityStep"
      v-model:open="isAddingActivity"
      :steps="steps"
      :step="activityStep"
      :save="createActivity"
    />
    <ItineraryActivitySlideover
      v-if="canEdit && steps && editedActivity"
      v-model:open="isEditingActivity"
      :steps="steps"
      :activity="editedActivity"
      :save="(input: ActivityInput) => updateActivity(editedActivity!, input)"
    />
    <ItineraryActivityDeleteModal
      v-if="canEdit && deletedActivity"
      v-model:open="isDeletingActivity"
      :activity="deletedActivity"
      :remove="deleteActivity"
    />
    <ItineraryTransportSlideover
      v-if="canEdit && steps && transportOrigin"
      v-model:open="isAddingTransport"
      :steps="steps"
      :from-step="transportOrigin"
      :save="createTransport"
    />
    <ItineraryTransportSlideover
      v-if="canEdit && steps && editedTransport"
      v-model:open="isEditingTransport"
      :steps="steps"
      :transport="editedTransport"
      :save="(input: TransportInput) => updateTransport(editedTransport!, input)"
    />
    <ItineraryTransportDeleteModal
      v-if="canEdit && steps && deletedTransport"
      v-model:open="isDeletingTransport"
      :steps="steps"
      :transport="deletedTransport"
      :remove="deleteTransport"
    />
  </div>
</template>
