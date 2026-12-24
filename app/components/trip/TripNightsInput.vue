<script setup lang="ts">
import { STEP_NIGHTS_MAX } from '#shared/schemas/trip'

defineProps<{ placeName: string }>()

const nights = defineModel<number>({ required: true })
</script>

<template>
  <div
    role="group"
    :aria-label="`Nuits à ${placeName}`"
    class="flex items-center rounded-full bg-elevated"
  >
    <UButton
      icon="i-lucide-minus"
      color="neutral"
      variant="ghost"
      aria-label="Une nuit de moins"
      :disabled="nights === 0"
      @click="nights--"
    />
    <span
      class="min-w-14 text-center font-medium tabular-nums"
      aria-live="polite"
    >
      {{ formatNights(nights) }}
    </span>
    <UButton
      icon="i-lucide-plus"
      color="neutral"
      variant="ghost"
      aria-label="Une nuit de plus"
      :disabled="nights === STEP_NIGHTS_MAX"
      @click="nights++"
    />
  </div>
</template>
