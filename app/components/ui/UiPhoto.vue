<script setup lang="ts">
// Image vide : une photo cachée est téléchargée quand même, sauf si le navigateur n'a pas d'adresse à ouvrir
const EMPTY_IMAGE = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=='

const { name, alt = '', sizes, media } = defineProps<{
  name: string
  alt?: string
  sizes: string
  // Écrans où la photo s'affiche, par exemple « (min-width: 64rem) ». Ailleurs, elle n'est pas téléchargée
  media?: string
}>()
</script>

<template>
  <picture class="relative block overflow-hidden">
    <source
      v-for="format in (['avif', 'webp'] as const)"
      :key="format"
      :type="`image/${format}`"
      :media="media"
      :srcset="getPhotoSrcset(name, format)"
      :sizes="sizes"
    >
    <img
      :src="media ? EMPTY_IMAGE : getPhotoUrl(name, 1920)"
      :alt="alt"
      width="1920"
      height="1280"
      loading="lazy"
      decoding="async"
      class="absolute inset-0 size-full object-cover object-top"
    >
  </picture>
</template>
