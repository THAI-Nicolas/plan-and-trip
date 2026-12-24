<script setup lang="ts">
import type { Step } from '#shared/types/step'

const { step } = defineProps<{ step: Step, number: number, editable: boolean }>()
defineEmits<{ edit: [] }>()

const dates = computed(() => formatStepDates(step) ?? 'Pas encore de dates')
const nights = computed(() => countNights(step))
</script>

<template>
  <div class="flex gap-4 py-3">
    <span class="grid size-8 shrink-0 place-items-center rounded-full bg-primary text-sm font-semibold text-inverted tabular-nums">
      {{ number }}
    </span>
    <div class="flex min-w-0 flex-1 flex-col gap-1">
      <div class="flex flex-wrap items-baseline justify-between gap-x-4">
        <h3 class="min-w-0 wrap-anywhere">
          {{ step.placeName }}
        </h3>
        <p
          v-if="nights"
          class="shrink-0 text-muted"
        >
          {{ nights }} {{ nights > 1 ? 'nuits' : 'nuit' }}
        </p>
      </div>
      <p class="text-muted">
        {{ dates }}
      </p>
      <p
        v-if="step.notes"
        class="whitespace-pre-line wrap-anywhere"
      >
        {{ step.notes }}
      </p>
    </div>
    <UTooltip
      v-if="editable"
      text="Modifier"
    >
      <UButton
        icon="i-lucide-pencil"
        color="neutral"
        variant="ghost"
        class="-my-1 self-start"
        :aria-label="`Modifier ${step.placeName}`"
        @click="$emit('edit')"
      />
    </UTooltip>
  </div>
</template>
