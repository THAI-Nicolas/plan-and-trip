<script setup lang="ts">
import type { TripDetails } from '#shared/types/trip'

const { trip, remove } = defineProps<{
  trip: TripDetails
  remove: () => Promise<void>
}>()

const toast = useToast()
const isOpen = ref(false)
const isDeleting = ref(false)

const consequence = computed(() => {
  const members = trip.members.length > 1 ? ', pour tous ses membres' : ''
  return `«\u00A0${trip.name}\u00A0» et tout son contenu seront supprimés définitivement${members}.`
})

async function onConfirm() {
  if (isDeleting.value) return
  isDeleting.value = true

  try {
    await remove()
    isOpen.value = false
    toast.add({ title: 'Voyage supprimé.', color: 'success' })
    await navigateTo('/voyages')
  } catch (error) {
    toast.add({ title: getApiErrorMessage(error), color: 'error' })
  } finally {
    isDeleting.value = false
  }
}
</script>

<template>
  <UModal
    v-model:open="isOpen"
    title="Supprimer le voyage"
    :description="consequence"
    :close="false"
    :dismissible="!isDeleting"
    :ui="{ description: 'wrap-anywhere', footer: 'justify-end' }"
  >
    <UButton
      color="error"
      variant="outline"
      size="lg"
      label="Supprimer le voyage"
      class="justify-center sm:self-start"
    />
    <template #footer>
      <UButton
        color="neutral"
        variant="outline"
        size="lg"
        label="Annuler"
        :disabled="isDeleting"
        @click="isOpen = false"
      />
      <UButton
        color="error"
        size="lg"
        label="Supprimer le voyage"
        :loading="isDeleting"
        @click="onConfirm"
      />
    </template>
  </UModal>
</template>
