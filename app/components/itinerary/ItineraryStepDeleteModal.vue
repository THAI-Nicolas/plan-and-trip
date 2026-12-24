<script setup lang="ts">
import type { LinkedTransport, Step, StepLinkedItems } from '#shared/types/step'

const { step, loadLinkedItems } = defineProps<{
  step: Step
  loadLinkedItems: (step: Step) => Promise<StepLinkedItems>
  remove: (step: Step) => Promise<void>
}>()

const isOpen = defineModel<boolean>('open', { required: true })

const toast = useToast()
const linkedItems = ref<StepLinkedItems>()

const description = computed(() => `L'étape «\u00A0${step.placeName}\u00A0» sera supprimée définitivement.`)
const linkedNames = computed(() => {
  const { transports = [], activities = [] } = linkedItems.value ?? {}
  return [...transports.map(getTransportName), ...activities]
})

function getTransportName({ type, from, to }: LinkedTransport) {
  const label = TRANSPORT_LABELS[type]
  return to ? `${label}, ${from} vers ${to}` : label
}

// La liste est relue à chaque ouverture : un autre membre a pu la changer
watch(isOpen, async (open) => {
  if (!open) return
  linkedItems.value = undefined

  try {
    linkedItems.value = await loadLinkedItems(step)
  } catch (error) {
    isOpen.value = false
    toast.add({ title: getApiErrorMessage(error), color: 'error' })
  }
}, { immediate: true })
</script>

<template>
  <UiDeleteModal
    v-model:open="isOpen"
    title="Supprimer l'étape"
    :description="description"
    success-message="Étape supprimée."
    :loading="!linkedItems"
    :remove="() => remove(step)"
  >
    <template
      v-if="linkedNames.length"
      #body
    >
      <p>Ces éléments seront supprimés avec elle.</p>
      <ul class="mt-2 list-disc ps-5">
        <li
          v-for="(name, index) in linkedNames"
          :key="index"
          class="wrap-anywhere"
        >
          {{ name }}
        </li>
      </ul>
    </template>
  </UiDeleteModal>
</template>
