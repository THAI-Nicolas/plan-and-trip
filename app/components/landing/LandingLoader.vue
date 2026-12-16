<script setup lang="ts">
import loaderScript from '~/assets/js/loader.js?raw'

// Dans le HTML du serveur seulement : en arrivant depuis une autre page du site, rien ne s'affiche
if (import.meta.server) {
  useHead({ script: [{ innerHTML: loaderScript }] })
}
</script>

<template>
  <!-- Caché tant que loader.js ne l'affiche pas. Le contenu de la page est déjà dessous. -->
  <div
    aria-hidden="true"
    class="fixed inset-0 z-90 hidden items-center justify-center bg-primary loading:flex loading:transition-opacity loading:duration-150 loading:starting:opacity-0 leaving:flex leaving:-translate-y-full leaving:transition-transform leaving:duration-700 leaving:ease-in-out [&>svg]:h-8 sm:[&>svg]:h-10"
  >
    <UiLogo
      inverted
      animated
    />
  </div>
</template>
