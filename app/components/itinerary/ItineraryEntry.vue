<script setup lang="ts">
defineProps<{ icon: string, title: string, aside: string | null, times: string | null, notes: string | null }>()
</script>

<template>
  <div class="flex gap-4">
    <div class="flex min-w-0 flex-1 gap-3">
      <UIcon
        :name="icon"
        class="mt-0.5 size-5 shrink-0 text-muted"
      />
      <div class="flex min-w-0 flex-1 flex-col gap-1">
        <div class="flex flex-wrap items-baseline justify-between gap-x-4">
          <p class="min-w-0 font-semibold text-highlighted wrap-anywhere">
            {{ title }}
          </p>
          <p
            v-if="aside"
            class="shrink-0 text-muted"
          >
            {{ aside }}
          </p>
        </div>
        <p
          v-if="times"
          class="text-muted"
        >
          {{ times }}
        </p>
        <slot />
        <p
          v-if="notes"
          class="whitespace-pre-line wrap-anywhere"
        >
          {{ notes }}
        </p>
      </div>
    </div>
    <slot name="actions" />
  </div>
</template>
