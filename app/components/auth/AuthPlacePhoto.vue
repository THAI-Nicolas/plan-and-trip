<script setup lang="ts">
const DESKTOP_QUERY = '(min-width: 64rem)'
const DISPLAY_DURATION = 7000
// Moitié de l'écran en largeur, ou plus si la hauteur l'impose (photos en 3:2)
const SIZES = 'max(50vw, 150vh)'
// Image vide : sous 64rem (1024 px), la photo est masquée et ne doit pas être téléchargée
const EMPTY_IMAGE = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=='

const places = [
  { name: 'Manarola, Italie', photo: 'manarola' },
  { name: 'Kyoto, Japon', photo: 'kyoto' },
  { name: 'Chefchaouen, Maroc', photo: 'chefchaouen' },
  { name: 'Zermatt, Suisse', photo: 'zermatt' }
] as const

const index = ref(0)
const isDesktop = ref(false)
const isPaused = ref(false)
const place = computed(() => places[index.value] ?? places[0])
const pauseLabel = computed(() => isPaused.value ? 'Relancer le défilement des photos' : 'Mettre en pause le défilement des photos')

let timer: ReturnType<typeof setTimeout> | undefined
let desktopMedia: MediaQueryList | undefined

async function showNextPlace() {
  const nextIndex = (index.value + 1) % places.length
  const image = new Image()
  image.sizes = SIZES
  image.srcset = getPhotoSrcset(places[nextIndex]!.photo, 'avif')
  await image.decode().catch(() => {})

  if (isDesktop.value && !isPaused.value) index.value = nextIndex
}

watch([index, isDesktop, isPaused], () => {
  clearTimeout(timer)
  if (isDesktop.value && !isPaused.value) timer = setTimeout(showNextPlace, DISPLAY_DURATION)
})

function updateIsDesktop() {
  isDesktop.value = desktopMedia?.matches ?? false
}

onMounted(() => {
  isPaused.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  desktopMedia = window.matchMedia(DESKTOP_QUERY)
  desktopMedia.addEventListener('change', updateIsDesktop)
  updateIsDesktop()
})

onBeforeUnmount(() => {
  clearTimeout(timer)
  desktopMedia?.removeEventListener('change', updateIsDesktop)
})
</script>

<template>
  <div class="relative overflow-hidden">
    <!-- La nouvelle photo apparaît par-dessus l'ancienne, qui reste en place pendant le fondu -->
    <Transition
      enter-active-class="z-10 transition-opacity duration-1000 motion-reduce:duration-0"
      enter-from-class="opacity-0"
      leave-active-class="transition-opacity duration-1000"
    >
      <picture
        :key="place.name"
        class="absolute inset-0"
      >
        <source
          v-for="format in (['avif', 'webp'] as const)"
          :key="format"
          :type="`image/${format}`"
          :media="DESKTOP_QUERY"
          :sizes="SIZES"
          :srcset="getPhotoSrcset(place.photo, format)"
        >
        <img
          :src="EMPTY_IMAGE"
          alt=""
          class="size-full object-cover"
        >
      </picture>
    </Transition>

    <div class="absolute inset-x-6 bottom-6 z-20 flex items-center justify-between">
      <p class="rounded-full bg-primary px-4 py-1.5 text-sm font-medium text-white">
        {{ place.name }}
      </p>
      <UTooltip :text="pauseLabel">
        <UButton
          :icon="isPaused ? 'i-lucide-play' : 'i-lucide-pause'"
          :aria-label="pauseLabel"
          @click="isPaused = !isPaused"
        />
      </UTooltip>
    </div>
  </div>
</template>
