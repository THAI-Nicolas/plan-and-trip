<script setup lang="ts">
import manarola from '~/assets/img/manarola.webp'

const place = { name: 'Manarola, Italie', image: manarola }
// Image vide : sous 1024 px, la photo est masquée et ne doit pas être téléchargée
const EMPTY_IMAGE = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=='
</script>

<template>
  <div class="relative overflow-hidden">
    <picture>
      <source
        media="(min-width: 1024px)"
        :srcset="place.image"
      >
      <img
        :src="EMPTY_IMAGE"
        alt=""
        class="size-full object-cover"
      >
    </picture>
    <p class="absolute bottom-7 left-7 rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-white">
      {{ place.name }}
    </p>
  </div>
</template>
