<script setup lang="ts">
import type { Step } from '#shared/types/step'

const { step } = defineProps<{ step: Step, number: number, movable: boolean, warning: string | null }>()

const dates = computed(() => formatStepDates(step) ?? 'Pas encore de dates')
const nights = computed(() => countNights(step))
</script>

<template>
  <div class="group/step flex gap-4 py-3">
    <div
      class="flex shrink-0 flex-col items-center gap-1 self-start"
      :class="movable && 'cursor-grab touch-none pointer-coarse:-m-1.5 pointer-coarse:p-1.5'"
      :data-step-handle="movable || undefined"
    >
      <span class="grid size-8 place-items-center rounded-full bg-primary text-sm font-semibold text-inverted tabular-nums">
        {{ number }}
      </span>
      <UIcon
        v-if="movable"
        name="i-lucide-grip-horizontal"
        class="size-4 text-muted opacity-0 group-hover/step:opacity-100 pointer-coarse:opacity-100"
      />
    </div>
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
        v-if="warning"
        class="flex gap-2 font-medium text-highlighted"
      >
        <UIcon
          name="i-lucide-triangle-alert"
          class="mt-1 size-4 shrink-0"
        />
        <span class="min-w-0 wrap-anywhere">{{ warning }}</span>
      </p>
      <p
        v-if="step.notes"
        class="whitespace-pre-line wrap-anywhere"
      >
        {{ step.notes }}
      </p>
    </div>
    <slot name="actions" />
  </div>
</template>
