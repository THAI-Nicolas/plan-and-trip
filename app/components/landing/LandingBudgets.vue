<script setup lang="ts">
const VIEWERS: DemoMemberId[] = ['lea', 'karim', 'ines']

const root = useTemplateRef<HTMLElement>('root')

// Les téléphones montent l'un après l'autre
useGsap(root, (gsap) => {
  gsap.from('[data-phone]', {
    y: i => `${5 + i * 5}rem`,
    ease: 'none',
    scrollTrigger: { trigger: '[data-phones]', start: 'top bottom', end: 'top 30%', scrub: true }
  })
}, GSAP_QUERIES.desktop)
</script>

<template>
  <section
    ref="root"
    class="overflow-hidden pt-20 lg:pt-32"
  >
    <div class="flex flex-col gap-5 px-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12 lg:px-10">
      <h2 class="text-section lg:max-w-[11em]">
        Chacun voit ses comptes, dans sa couleur
      </h2>
      <p class="max-w-sm text-lg leading-snug text-balance lg:text-xl lg:leading-snug">
        Tu sais tout de suite ce que tu récupères ou ce que tu dois.
      </p>
    </div>

    <!-- Se fait glisser du doigt sur mobile et tablette. Le téléphone suivant dépasse pour le montrer -->
    <ul
      data-phones
      data-scroller
      class="mt-10 flex snap-x snap-mandatory scroll-px-6 gap-5 overflow-x-auto px-6 [scrollbar-width:none] lg:mx-auto lg:mt-16 lg:max-w-288 lg:gap-[4%] lg:overflow-visible lg:px-10"
    >
      <li
        v-for="id in VIEWERS"
        :key="id"
        data-phone
        class="w-[88%] max-w-88 shrink-0 snap-start lg:w-auto lg:max-w-none lg:min-w-0 lg:flex-1"
      >
        <p class="mb-4 flex items-center justify-center gap-2 font-semibold text-highlighted">
          <UiUserAvatar :user="DEMO_MEMBERS[id]" />
          L'écran de {{ DEMO_MEMBERS[id].displayName }}
        </p>
        <LandingAppPhone>
          <LandingAppBalance :viewer="id" />
        </LandingAppPhone>
      </li>
    </ul>
  </section>
</template>
