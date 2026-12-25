<script setup lang="ts">
defineProps<{ to: string, label: string }>()
</script>

<template>
  <ULink
    :to="to"
    class="-ms-1 inline-flex items-center gap-1 font-medium text-muted hover:text-highlighted pointer-coarse:min-h-11"
  >
    <UIcon
      name="i-lucide-chevron-left"
      class="size-5"
    />
    {{ label }}
  </ULink>
</template>
