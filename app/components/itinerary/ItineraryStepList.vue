<script setup lang="ts">
import type { Step } from '#shared/types/step'

defineProps<{ steps?: Step[] }>()
</script>

<template>
  <ol class="max-w-2xl">
    <template v-if="steps">
      <li
        v-for="(step, index) in steps"
        :key="step.id"
      >
        <ItineraryStep
          :step="step"
          :number="index + 1"
        />
      </li>
    </template>
    <template v-else>
      <li
        v-for="index in 3"
        :key="index"
        aria-hidden="true"
        class="flex gap-4 py-3"
      >
        <USkeleton class="size-8 rounded-full" />
        <USkeleton class="h-14 flex-1" />
      </li>
    </template>
  </ol>
</template>
