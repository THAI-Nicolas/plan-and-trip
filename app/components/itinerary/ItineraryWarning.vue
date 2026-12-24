<script setup lang="ts">
defineProps<{ message: string }>()
</script>

<template>
  <p class="flex gap-2 font-medium text-highlighted">
    <UIcon
      name="i-lucide-triangle-alert"
      class="mt-1 size-4 shrink-0"
    />
    <span class="min-w-0 wrap-anywhere">{{ message }}</span>
  </p>
</template>
