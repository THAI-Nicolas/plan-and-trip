<script setup lang="ts">
import { fr } from '@nuxt/ui/locale'

useHead({
  titleTemplate: title => title ? `${title} | plan&trip` : 'plan&trip'
})

// Par défaut, une page reste hors des moteurs de recherche. Les pages publiques utilisent usePublicSeo.
useSeoMeta({ robots: 'noindex' })
</script>

<template>
  <UApp :locale="fr">
    <NuxtLoadingIndicator color="var(--ui-secondary)" />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>
