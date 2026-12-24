<script setup lang="ts">
import type { Step } from '#shared/types/step'

defineProps<{ steps?: Step[], editable: boolean }>()
defineEmits<{ edit: [step: Step], delete: [step: Step] }>()
</script>

<template>
  <ol>
    <template v-if="steps">
      <li
        v-for="(step, index) in steps"
        :key="step.id"
      >
        <ItineraryStep
          :step="step"
          :number="index + 1"
          :editable="editable"
          @edit="$emit('edit', step)"
          @delete="$emit('delete', step)"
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
