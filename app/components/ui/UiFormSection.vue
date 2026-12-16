<script setup lang="ts">
defineProps<{ title: string }>()

const titleId = useId()
</script>

<template>
  <section
    :aria-labelledby="titleId"
    class="grid gap-6 py-8 lg:grid-cols-3 lg:gap-8"
  >
    <h2 :id="titleId">
      {{ title }}
    </h2>
    <div class="flex max-w-xl flex-col gap-6 lg:col-span-2">
      <slot />
    </div>
  </section>
</template>
