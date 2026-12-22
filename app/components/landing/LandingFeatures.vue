<script setup lang="ts">
// opening : bord d'où part l'ouverture de la photo, au format clip-path
const features = [
  {
    photo: 'marche',
    alt: 'Étal de fleurs sur un marché, avec les prix sur des ardoises',
    title: 'Ton budget reste privé',
    text: 'Les autres voient seulement les dépenses que tu partages avec eux.',
    opening: 'inset(100% 0% 0% 0%)'
  },
  {
    photo: 'amis',
    alt: 'Quatre amis de dos sur un chemin de randonnée',
    title: 'Invite tes amis avec un lien',
    text: 'Chacun peut modifier le voyage ou seulement le consulter.',
    opening: 'inset(50% 50% 50% 50%)'
  }
]

const root = useTemplateRef<HTMLElement>('root')

useGsap(root, (gsap) => {
  gsap.utils.toArray<HTMLElement>('[data-feature]').forEach((feature, i) => {
    const photo = feature.querySelector('[data-photo]')
    const timeline = gsap.timeline({ scrollTrigger: { trigger: photo, start: 'top 75%', once: true } })

    timeline
      .fromTo(photo, { clipPath: features[i]!.opening }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: 'power3.inOut' })
      .from(photo!.querySelector('img'), { scale: 1.25, duration: 1.6, ease: 'power3.out' }, 0.1)
  })
})

// Les textes avancent un peu moins vite que les photos
useGsap(root, (gsap) => {
  gsap.utils.toArray<HTMLElement>('[data-feature]').forEach((feature) => {
    gsap.fromTo(feature.querySelector('[data-text]'), { y: 60 }, {
      y: -60,
      ease: 'none',
      scrollTrigger: { trigger: feature, start: 'top bottom', end: 'bottom top', scrub: true }
    })
  })
}, GSAP_QUERIES.desktop)
</script>

<template>
  <section
    ref="root"
    aria-label="Fonctions"
  >
    <UContainer class="flex flex-col gap-20 px-6 py-24 sm:gap-32 lg:gap-40">
      <div
        v-for="(feature, i) in features"
        :key="feature.photo"
        data-feature
        class="grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
      >
        <LandingPhoto
          data-photo
          :name="feature.photo"
          :alt="feature.alt"
          sizes="(min-width: 64rem) 58vw, 100vw"
          class="aspect-4/3 rounded-2xl lg:col-span-7"
          :class="i % 2 === 0 && 'lg:order-last'"
        />
        <div
          data-text
          class="lg:col-span-5"
        >
          <h2 class="text-3xl text-balance sm:text-5xl">
            {{ feature.title }}
          </h2>
          <p class="mt-4 max-w-md text-balance sm:text-lg">
            {{ feature.text }}
          </p>
        </div>
      </div>
    </UContainer>
  </section>
</template>
