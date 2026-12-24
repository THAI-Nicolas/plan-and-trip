<script setup lang="ts">
import type { Activity } from '#shared/types/activity'
import type { Step } from '#shared/types/step'

const { activity, step } = defineProps<{ activity: Activity, step: Step }>()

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
  </ItineraryEntry>
</template>
