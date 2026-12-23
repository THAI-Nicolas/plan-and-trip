<script setup lang="ts">
// Texte vide par défaut : à côté du nom du voyage, la photo n'apporte pas d'information
const { cover, sizes, alt = '' } = defineProps<{
  cover: TripCover
  // Largeur affichée, pour que le navigateur choisisse le bon fichier
  sizes: string
  alt?: string
}>()

const PHOTOS: Record<TripCover, string> = {
  default: 'manarola',
  kyoto: 'kyoto',
  chefchaouen: 'chefchaouen',
  lauterbrunnen: 'zermatt'
}

const photo = computed(() => PHOTOS[cover])
</script>

<template>
  <img
    :src="getPhotoUrl(photo, 1280)"
    :srcset="getPhotoSrcset(photo, 'webp')"
    :sizes="sizes"
    :alt="alt"
    width="1280"
    height="854"
    loading="lazy"
    decoding="async"
    class="w-full object-cover"
  >
</template>
