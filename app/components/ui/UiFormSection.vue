<script setup lang="ts">
defineProps<{
  title: string
  description?: string
}>()

const titleId = useId()
</script>

<template>
  <section
    :aria-labelledby="titleId"
    class="grid gap-6 py-8 lg:grid-cols-3 lg:gap-8"
  >
    <div class="flex flex-col gap-1">
      <h2 :id="titleId">
        {{ title }}
      </h2>
      <p
        v-if="description"
        class="text-sm text-muted"
      >
        {{ description }}
      </p>
    </div>
    <div class="flex max-w-xl flex-col gap-6 lg:col-span-2">
      <slot />
    </div>
  </section>
</template>
