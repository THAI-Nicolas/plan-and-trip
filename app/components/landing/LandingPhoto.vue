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
const files = import.meta.glob<string>('~/assets/img/landing/*.{avif,webp}', { eager: true, query: '?url', import: 'default' })

// Fichiers nommés « manarola-1280.avif » : la largeur se lit dans le nom
function getSources(format: 'avif' | 'webp') {
  return Object.entries(files).flatMap(([path, url]) => {
    const [, photo, width, extension] = path.match(/([^/]+)-(\d+)\.(\w+)$/) ?? []
    return photo === name && extension === format ? [{ url, width: Number(width) }] : []
  })
}

const toSrcset = (sources: { url: string, width: number }[]) => sources.map(({ url, width }) => `${url} ${width}w`).join(', ')

const avifSrcset = toSrcset(getSources('avif'))
const webpSources = getSources('webp')
const fallback = webpSources.find(source => source.width === WIDTH)?.url
</script>

<template>
  <!-- La taille se règle sur le composant, la photo remplit toute la place -->
  <picture class="relative block overflow-hidden">
    <source
      type="image/avif"
      :srcset="avifSrcset"
      :sizes="sizes"
    >
    <img
      :src="fallback"
      :srcset="toSrcset(webpSources)"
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
