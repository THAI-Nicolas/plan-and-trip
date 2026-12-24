<script setup lang="ts">
import type { Step } from '#shared/types/step'
import type { Transport } from '#shared/types/transport'

const { transports, steps, index } = defineProps<{ transports: Transport[], steps: Step[], index: number, editable: boolean }>()
defineEmits<{ edit: [transport: Transport], delete: [transport: Transport] }>()

const items = computed(() => {
  const fromStep = steps[index]!
  return transports
    .filter(({ fromStepId }) => fromStepId === fromStep.id)
    .map((transport) => {
      const toStep = steps.find(({ id }) => id === transport.toStepId)
      return { transport, fromStep, toStep, isDirect: toStep === steps[index + 1] }
    })
    // D'abord les transports sur place, puis ceux qui quittent l'étape
    .toSorted((a, b) => Number(!!a.toStep) - Number(!!b.toStep))
})
</script>

<template>
  <ul
    v-if="items.length"
    class="flex flex-col gap-4 ps-12 pt-1 pb-4"
  >
    <li
      v-for="item in items"
      :key="item.transport.id"
    >
      <ItineraryTransport
        v-bind="item"
        :editable="editable"
        @edit="$emit('edit', item.transport)"
        @delete="$emit('delete', item.transport)"
      />
    </li>
  </ul>
</template>
