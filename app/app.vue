<script setup lang="ts">
import { fr } from '@nuxt/ui/locale'

useHead({
  titleTemplate: title => title ? `${title} | plan&trip` : 'plan&trip'
})
</script>

<template>
  <UApp :locale="fr">
    <NuxtLoadingIndicator color="var(--ui-secondary)" />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>
