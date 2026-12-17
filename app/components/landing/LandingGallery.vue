<script setup lang="ts">
const places = [
  { photo: 'kyoto', name: 'Kyoto', alt: 'Allée bordée de portiques rouges dans un sanctuaire de Kyoto', isWide: true },
  { photo: 'chefchaouen', name: 'Chefchaouen', alt: 'Escalier et murs peints en bleu dans une ruelle de Chefchaouen', isWide: false },
  { photo: 'bali', name: 'Bali', alt: 'Rizières en terrasses et palmiers à Bali', isWide: true },
  { photo: 'lisbonne', name: 'Lisbonne', alt: 'Rails du funiculaire dans une rue en pente de Lisbonne', isWide: false }
]

const root = useTemplateRef<HTMLElement>('root')
const frame = useTemplateRef<HTMLElement>('frame')
const track = useTemplateRef<HTMLElement>('track')

// Sur ordinateur, la section reste à l'écran et les photos avancent à l'horizontale
useGsap(root, (gsap) => {
  gsap.set(frame.value, { overflow: 'hidden', scrollLeft: 0, attr: { tabindex: -1 } })

  const slide = gsap.to(track.value, {
    x: () => frame.value!.clientWidth - track.value!.offsetWidth,
    ease: 'none',
    scrollTrigger: { trigger: root.value, start: 'top top', end: 'bottom bottom', scrub: true, invalidateOnRefresh: true }
  })

  gsap.utils.toArray<HTMLElement>('[data-place]').forEach((place) => {
    // Chaque photo glisse dans son cadre, à contresens
    gsap.fromTo(place.querySelector('img'), { scale: 1.2, xPercent: -9 }, {
      xPercent: 9,
      ease: 'none',
      scrollTrigger: { trigger: place, containerAnimation: slide, start: 'left right', end: 'right left', scrub: true }
    })
    gsap.from(place.querySelector('[data-name]'), {
      yPercent: 110,
      duration: 0.8,
      ease: 'power3.out',
      // Les premières photos sont déjà visibles : leur nom arrive avec la section
      scrollTrigger: place.offsetLeft < frame.value!.clientWidth * 0.85
        ? { trigger: root.value, start: 'top 40%' }
        : { trigger: place, containerAnimation: slide, start: 'left 85%', toggleActions: 'play none none reverse' }
    })
  })
}, GSAP_QUERIES.desktop)
</script>

<template>
  <!-- La hauteur fixe la durée du défilement horizontal -->
  <section
    ref="root"
    class="bg-primary text-white lg:motion-safe:h-[340svh]"
  >
    <div class="flex flex-col gap-8 py-20 sm:gap-12 sm:py-28 lg:py-12 lg:motion-safe:sticky lg:motion-safe:top-0 lg:motion-safe:h-svh lg:motion-safe:pt-[calc(var(--ui-header-height)+2rem)] lg:short:gap-6 lg:short:pb-6">
      <UContainer class="w-full px-6">
        <h2
          id="titre-galerie"
          class="text-3xl text-white sm:text-5xl"
        >
          Quatre idées de voyage
        </h2>
      </UContainer>

      <!-- Sans animation et sur écran tactile, les photos se parcourent en balayant -->
      <div
        ref="frame"
        data-scroller
        role="region"
        aria-labelledby="titre-galerie"
        tabindex="0"
        class="focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white @container snap-x snap-mandatory scroll-px-6 overflow-x-auto pointer-coarse:[scrollbar-width:none] lg:min-h-0 lg:flex-1 lg:snap-none"
      >
        <ul
          ref="track"
          class="flex w-max gap-4 px-[max(1.5rem,calc(50cqw-var(--ui-container)/2+1.5rem))] sm:gap-8 lg:px-[max(2rem,calc(50cqw-var(--ui-container)/2+2rem))] lg:motion-safe:h-full"
        >
          <li
            v-for="place in places"
            :key="place.photo"
            data-place
            class="flex snap-start flex-col gap-3 sm:gap-4"
            :class="place.isWide ? 'w-[82cqw] sm:w-[62cqw] lg:w-[58cqw]' : 'w-[82cqw] sm:w-[50cqw] lg:w-[38cqw]'"
          >
            <h3 class="overflow-hidden text-2xl text-white sm:text-3xl">
              <span
                data-name
                class="block"
              >{{ place.name }}</span>
            </h3>
            <LandingPhoto
              :name="place.photo"
              :alt="place.alt"
              sizes="(min-width: 64rem) 70vw, 82vw"
              class="aspect-4/5 rounded-2xl sm:aspect-3/2 lg:min-h-0 lg:motion-safe:aspect-auto lg:motion-safe:flex-1"
            />
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
