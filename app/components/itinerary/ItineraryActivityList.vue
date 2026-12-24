<script setup lang="ts">
import type { Activity } from '#shared/types/activity'
import type { Step } from '#shared/types/step'

const { activities, step } = defineProps<{ activities: Activity[], step: Step, editable: boolean }>()
defineEmits<{ edit: [activity: Activity], delete: [activity: Activity] }>()

const isOpen = ref(false)

const items = computed(() => activities.filter(({ stepId }) => stepId === step.id))
const label = computed(() => items.value.length > 1 ? `${items.value.length} activités` : '1 activité')

// Une activité qu'on vient d'ajouter ou de changer d'étape doit se voir, même si la liste était repliée
watch(() => items.value.length, (count, previousCount) => {
  if (count > previousCount) isOpen.value = true
})
</script>

<template>
  <UCollapsible
    v-if="items.length"
    v-model:open="isOpen"
    class="-mt-2 ps-12 pb-2"
  >
    <UButton
      :label="label"
      color="neutral"
      variant="ghost"
      trailing-icon="i-lucide-chevron-down"
      class="group -ms-4"
      :ui="{ trailingIcon: 'transition-transform group-data-[state=open]:rotate-180 motion-reduce:transition-none' }"
    />
    <template #content>
      <ul class="flex flex-col gap-4 pt-2 pb-6">
        <li
          v-for="activity in items"
          :key="activity.id"
        >
          <ItineraryActivity
            :activity="activity"
            :step="step"
            :editable="editable"
            @edit="$emit('edit', activity)"
            @delete="$emit('delete', activity)"
          />
        </li>
      </ul>
    </template>
  </UCollapsible>
</template>
