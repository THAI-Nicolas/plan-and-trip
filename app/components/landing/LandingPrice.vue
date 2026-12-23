<script setup lang="ts">
const { cents } = defineProps<{ cents: number }>()

const root = useTemplateRef<HTMLElement>('root')
const price = computed(() => formatEuros(cents))

// Les chiffres montent l'un après l'autre quand le prix change
watch(price, async () => {
  if (!window.matchMedia(GSAP_QUERIES.all).matches) return
  const { gsap } = await loadGsap()
  if (!root.value) return
  gsap.fromTo(root.value.children, { yPercent: 100 }, { yPercent: 0, duration: 0.5, stagger: 0.05, ease: 'power3.out', overwrite: true })
}, { flush: 'post' })
</script>

<template>
  <span>
    <span
      class="sr-only"
      aria-live="polite"
    >{{ price }}</span>
    <span
      ref="root"
      aria-hidden="true"
      class="flex overflow-hidden font-display whitespace-pre tabular-nums"
    >
      <span
        v-for="(character, i) in price"
        :key="i"
        class="block"
      >{{ character }}</span>
    </span>
  </span>
</template>
