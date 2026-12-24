<script setup lang="ts">
import type { Activity } from '#shared/types/activity'
import type { Step } from '#shared/types/step'

const { activity, step } = defineProps<{ activity: Activity, step: Step, warning: string | null, editable: boolean }>()
defineEmits<{ edit: [], delete: [] }>()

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
    <ItineraryWarning
      v-if="warning"
      :message="warning"
    />
    <p
      v-if="activity.address"
      class="wrap-anywhere"
    >
      {{ activity.address }}
    </p>
    <template #actions>
      <ItineraryEntryMenu
        v-if="editable"
        :entry-name="activity.name"
        @edit="$emit('edit')"
        @delete="$emit('delete')"
      />
    </template>
  </ItineraryEntry>
</template>
