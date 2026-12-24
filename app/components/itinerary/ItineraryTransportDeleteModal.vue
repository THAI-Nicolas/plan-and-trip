<script setup lang="ts">
import type { Step } from '#shared/types/step'
import type { Transport } from '#shared/types/transport'

const { steps, transport } = defineProps<{
  steps: Step[]
  transport: Transport
  remove: (transport: Transport) => Promise<void>
}>()

const isOpen = defineModel<boolean>('open', { required: true })

const description = computed(() => {
  const getPlaceName = (stepId: string | null) => steps.find(({ id }) => id === stepId)?.placeName
  const from = getPlaceName(transport.fromStepId) ?? ''
  const name = getTransportName({ type: transport.type, from, to: getPlaceName(transport.toStepId) })
  return `«\u00A0${name}\u00A0» sera supprimé définitivement.`
})
</script>

<template>
  <UiDeleteModal
    v-model:open="isOpen"
    title="Supprimer le transport"
    :description="description"
    success-message="Transport supprimé."
    :remove="() => remove(transport)"
  />
</template>
