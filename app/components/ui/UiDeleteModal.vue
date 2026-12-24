<script setup lang="ts">
const { successMessage, remove } = defineProps<{
  title: string
  description: string
  successMessage: string
  loading?: boolean
  remove: () => Promise<void>
}>()
const emit = defineEmits<{ deleted: [] }>()

const isOpen = defineModel<boolean>('open', { default: false })

const toast = useToast()
const isDeleting = ref(false)

async function onConfirm() {
  if (isDeleting.value) return
  isDeleting.value = true

  try {
    await remove()
    isOpen.value = false
    toast.add({ title: successMessage, color: 'success' })
    emit('deleted')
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
    :title="title"
    :description="description"
    :close="false"
    :dismissible="!isDeleting"
    :ui="{ description: 'wrap-anywhere', footer: 'flex-wrap justify-end' }"
  >
    <slot />
    <template
      v-if="$slots.body"
      #body
    >
      <slot name="body" />
    </template>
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
        :label="title"
        :loading="loading || isDeleting"
        @click="onConfirm"
      />
    </template>
  </UModal>
</template>
