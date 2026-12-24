<script setup lang="ts">
defineProps<{
  totalCents?: number
  color: UserColor
  isGroup: boolean
}>()
</script>

<template>
  <div
    v-if="totalCents !== undefined"
    class="@container flex flex-col gap-3 rounded-lg p-5 sm:p-6"
    :class="USER_COLOR_CLASSES[color]"
  >
    <p class="text-lg">
      Total de tes dépenses
    </p>
    <p class="font-display text-4xl leading-none font-bold tracking-tight @sm:text-6xl">
      {{ formatEuros(totalCents) }}
    </p>
    <p v-if="isGroup">
      Visible par toi seul
    </p>
  </div>
  <USkeleton
    v-else
    aria-hidden="true"
    class="h-32"
  />
</template>
