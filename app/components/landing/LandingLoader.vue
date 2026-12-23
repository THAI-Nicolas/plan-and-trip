<script setup lang="ts">
import loaderScript from '~/assets/js/loader.js?raw'

// Dans le HTML du serveur seulement : en arrivant depuis une autre page du site, rien ne s'affiche
if (import.meta.server) {
  useHead({ script: [{ innerHTML: loaderScript }] })
}
</script>

<template>
  <!-- Caché tant que loader.js ne l'affiche pas. Le contenu de la page est déjà dessous.
       Blocs en colonnes sur ordinateur, en lignes ailleurs -->
  <div
    data-loader-screen
    aria-hidden="true"
    class="fixed inset-0 z-90 hidden flex-col overflow-hidden lg:flex-row loading:flex leaving:flex"
  >
    <div
      data-loader-cover
      class="absolute inset-0 -z-1 grid place-items-center bg-default"
    >
      <div class="w-[min(62vw,54rem)] *:h-auto *:w-full">
        <UiLogo />
      </div>
    </div>
    <div
      v-for="member in DEMO_MEMBERS"
      :key="member.displayName"
      :data-block="member.color"
      class="relative flex min-h-0 min-w-0 flex-1 origin-top-left items-center px-6 max-lg:-translate-x-full lg:translate-y-full lg:items-end lg:pb-8"
      :class="[USER_COLOR_CLASSES[member.color], member === DEMO_MEMBERS.ines && 'lg:order-first']"
    >
      <p class="font-display text-[15dvh] leading-none font-bold tracking-tighter lg:text-[8.3vw]">
        {{ member.displayName }}
      </p>
    </div>
  </div>
</template>
