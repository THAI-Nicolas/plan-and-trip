<script setup lang="ts">
const { name, alt = '', ratio = 3 / 2, priority = false } = defineProps<{
  name: string
  // Texte vide quand la photo n'apporte pas d'information
  alt?: string
  // Largeur affichée, pour que le navigateur choisisse le bon fichier
  sizes: string
  ratio?: number
  // Pour la photo du premier écran seulement
  priority?: boolean
}>()

const WIDTH = 1920
</script>

<template>
  <!-- La taille se règle sur le composant, la photo remplit toute la place -->
  <picture class="relative block overflow-hidden">
    <source
      type="image/avif"
      :srcset="getPhotoSrcset(name, 'avif')"
      :sizes="sizes"
    >
    <img
      :src="getPhotoUrl(name, WIDTH)"
      :srcset="getPhotoSrcset(name, 'webp')"
      :sizes="sizes"
      :alt="alt"
      :width="WIDTH"
      :height="Math.round(WIDTH / ratio)"
      :loading="priority ? 'eager' : 'lazy'"
      :fetchpriority="priority ? 'high' : undefined"
      :decoding="priority ? undefined : 'async'"
      class="absolute inset-0 size-full object-cover object-top"
    >
  </picture>
</template>
