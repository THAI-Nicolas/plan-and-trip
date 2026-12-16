<script setup lang="ts">
import chefchaouen from '~/assets/img/covers/chefchaouen.webp'
import kyoto from '~/assets/img/covers/kyoto.webp'
import lauterbrunnen from '~/assets/img/covers/lauterbrunnen.webp'
import manarola from '~/assets/img/covers/manarola.webp'

// Texte vide par défaut : à côté du nom du voyage, la photo n'apporte pas d'information
const { cover, alt = '' } = defineProps<{
  cover: TripCover
  alt?: string
}>()

const IMAGES: Record<TripCover, string> = {
  default: manarola,
  kyoto,
  chefchaouen,
  lauterbrunnen
}
</script>

<template>
  <img
    :src="IMAGES[cover]"
    :alt="alt"
    width="960"
    height="640"
    loading="lazy"
    decoding="async"
    class="aspect-2/1 w-full object-cover sm:aspect-3/2"
  >
</template>
