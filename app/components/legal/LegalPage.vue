<script setup lang="ts">
const { title, description } = defineProps<{ title: string, description: string, updatedAt: string }>()

usePublicSeo({ title, description })
</script>

<template>
  <UContainer class="px-6 py-10 sm:py-16">
    <article class="flex max-w-2xl flex-col gap-8 sm:gap-10">
      <header class="flex flex-col gap-2">
        <h1>{{ title }}</h1>
        <p class="text-sm text-muted">
          Mise à jour le {{ updatedAt }}
        </p>
      </header>
      <slot />
    </article>
  </UContainer>
</template>
