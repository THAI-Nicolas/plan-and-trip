<script setup lang="ts">
const { name, alt = '', sizes } = defineProps<{
  name: string
  // Texte vide quand la photo n'apporte pas d'information
  alt?: string
  // Largeur affichée, pour que le navigateur choisisse le bon fichier
  sizes: string
}>()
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
      :src="getPhotoUrl(name, 1920)"
      :srcset="getPhotoSrcset(name, 'webp')"
      :sizes="sizes"
      :alt="alt"
      width="1920"
      height="1280"
      loading="lazy"
      decoding="async"
      class="absolute inset-0 size-full object-cover object-top"
    >
  </picture>
</template>
