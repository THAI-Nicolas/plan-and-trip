<script setup lang="ts">
const words = 'plan&trip sert à préparer un voyage, de la première étape à la dernière dépense.'.split(' ')
const root = useTemplateRef<HTMLElement>('root')

// Les mots prennent leur couleur l'un après l'autre, au rythme du défilement
useGsap(root, (gsap) => {
  gsap.from('[data-word]', {
    opacity: 0.15,
    ease: 'none',
    stagger: 0.5,
    scrollTrigger: { trigger: root.value, start: 'top 60%', end: 'clamp(bottom 65%)', scrub: true }
  })
})
</script>

<template>
  <section ref="root">
    <UContainer class="px-6 py-24 sm:py-40">
      <p class="max-w-5xl font-display text-3xl leading-tight font-bold tracking-tight text-balance text-primary sm:text-5xl lg:text-6xl lg:leading-tight">
        <template
          v-for="(word, i) in words"
          :key="i"
        >
          <span data-word>{{ word }}</span>{{ ' ' }}
        </template>
      </p>
    </UContainer>
  </section>
</template>
