<script setup lang="ts">
import type { Activity } from '#shared/types/activity'
import type { Step } from '#shared/types/step'

const { activity, step } = defineProps<{ activity: Activity, step: Step, editable: boolean }>()
const emit = defineEmits<{ edit: [] }>()

const menuItems: ActionMenuItem[][] = [[{ label: 'Modifier', opensPanel: true, onSelect: () => emit('edit') }]]

const times = computed(() => formatActivityTimes(activity, step.timezone))
</script>

<template>
  <ItineraryEntry
    :icon="ACTIVITY_ICONS[activity.category]"
    :title="activity.name"
    :aside="ACTIVITY_CATEGORY_LABELS[activity.category]"
    :times="times"
    :notes="activity.notes"
  >
    <p
      v-if="activity.address"
      class="wrap-anywhere"
    >
      {{ activity.address }}
    </p>
    <template #actions>
      <UiActionMenu
        v-if="editable"
        :label="`Actions pour ${activity.name}`"
        :items="menuItems"
      />
    </template>
  </ItineraryEntry>
</template>
