<script setup lang="ts">
import type { Step } from '#shared/types/step'
import type { Transport } from '#shared/types/transport'

const { transport, fromStep, toStep, isDirect } = defineProps<{
  transport: Transport
  fromStep: Step
  toStep?: Step
  isDirect: boolean
  editable: boolean
}>()
defineEmits<{ edit: [], delete: [] }>()

const title = computed(() => {
  const label = TRANSPORT_LABELS[transport.type]
  return toStep && !isDirect ? `${label} vers ${toStep.placeName}` : label
})
const name = computed(() => getTransportName({ type: transport.type, from: fromStep.placeName, to: toStep?.placeName }))
const times = computed(() => formatTransportTimes(transport, fromStep.timezone, (toStep ?? fromStep).timezone))
const duration = computed(() => {
  const { departureAt, arrivalAt } = transport
  return departureAt && arrivalAt ? formatDuration(departureAt, arrivalAt) : null
})
</script>

<template>
  <ItineraryEntry
    :icon="TRANSPORT_ICONS[transport.type]"
    :title="title"
    :aside="duration"
    :times="times"
    :notes="transport.notes"
  >
    <ItineraryWarning
      v-if="toStep && !isDirect"
      message="Les étapes de ce trajet ne se suivent pas."
    />
    <p
      v-if="transport.reference"
      class="wrap-anywhere"
    >
      Référence {{ transport.reference }}
    </p>
    <template #actions>
      <ItineraryTransportMenu
        v-if="editable"
        :transport-name="name"
        @edit="$emit('edit')"
        @delete="$emit('delete')"
      />
    </template>
  </ItineraryEntry>
</template>
