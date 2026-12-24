<script setup lang="ts">
import type { Activity } from '#shared/types/activity'

const { activity } = defineProps<{
  activity: Activity
  remove: (activity: Activity) => Promise<void>
}>()

const isOpen = defineModel<boolean>('open', { required: true })
</script>

<template>
  <UiDeleteModal
    v-model:open="isOpen"
    title="Supprimer l'activité"
    :description="`«\u00A0${activity.name}\u00A0» sera supprimée définitivement.`"
    success-message="Activité supprimée."
    :remove="() => remove(activity)"
  />
</template>
