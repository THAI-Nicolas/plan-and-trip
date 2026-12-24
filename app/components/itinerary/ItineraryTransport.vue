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
  <div class="flex gap-4">
    <div class="flex min-w-0 flex-1 gap-3">
      <UIcon
        :name="TRANSPORT_ICONS[transport.type]"
        class="mt-0.5 size-5 shrink-0 text-muted"
      />
      <div class="flex min-w-0 flex-1 flex-col gap-1">
        <div class="flex flex-wrap items-baseline justify-between gap-x-4">
          <p class="min-w-0 font-semibold text-highlighted wrap-anywhere">
            {{ title }}
          </p>
          <p
            v-if="duration"
            class="shrink-0 text-muted"
          >
            {{ duration }}
          </p>
        </div>
        <p
          v-if="times"
          class="text-muted"
        >
          {{ times }}
        </p>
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
        <p
          v-if="transport.notes"
          class="whitespace-pre-line wrap-anywhere"
        >
          {{ transport.notes }}
        </p>
      </div>
    </div>
    <ItineraryTransportMenu
      v-if="editable"
      :transport-name="name"
      @edit="$emit('edit')"
      @delete="$emit('delete')"
    />
  </div>
</template>
