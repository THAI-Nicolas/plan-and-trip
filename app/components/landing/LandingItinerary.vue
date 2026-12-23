<script setup lang="ts">
const root = useTemplateRef<HTMLElement>('root')
const viewer = DEMO_MEMBERS.ines

// Le téléphone monte un peu plus vite que la page
useGsap(root, (gsap) => {
  gsap.from('[data-phone]', {
    y: '9rem',
    ease: 'none',
    scrollTrigger: { trigger: '[data-previews]', start: 'top bottom', end: 'bottom bottom', scrub: true }
  })
}, GSAP_QUERIES.desktop)
</script>

<template>
  <!-- Fond à la couleur d'Inès : c'est son écran que montrent les aperçus -->
  <section
    id="itineraire"
    ref="root"
    class="overflow-hidden px-6 pt-18 lg:px-10 lg:pt-26"
    :class="USER_COLOR_CLASSES[viewer.color]"
  >
    <div class="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
      <h2 class="text-section text-inherit">
        Prépare ton itinéraire
      </h2>
      <p class="max-w-sm text-lg text-balance leading-snug lg:text-xl lg:leading-snug">
        Ajoute tes étapes, tes trajets et tes activités. La carte affiche le parcours.
      </p>
    </div>

    <div
      data-previews
      class="relative mt-10 lg:mt-14"
    >
      <LandingAppPreview
        :viewer="viewer"
        role="img"
        aria-label="Itinéraire de Paris à Bastia, avec la liste des étapes et la carte"
        class="hidden h-168 rounded-t-2xl sm:flex lg:w-[88%]"
      />
      <LandingAppPhone
        data-phone
        role="img"
        aria-label="Le même itinéraire sur un téléphone"
        class="mx-auto h-132 max-w-88 sm:hidden lg:absolute lg:right-0 lg:bottom-0 lg:block lg:h-140 lg:w-80"
      >
        <div class="my-4 flex items-center justify-between gap-2 font-semibold">
          <span class="flex rounded-full bg-elevated p-1">
            <span class="rounded-full bg-default px-3 py-1.5 text-highlighted shadow-xs">Liste</span>
            <span class="px-3 py-1.5 font-medium text-muted">Carte</span>
          </span>
          <span class="rounded-full bg-primary px-3.5 py-2.5 leading-none whitespace-nowrap text-white">Ajouter</span>
        </div>
        <LandingAppSteps :viewer="viewer" />
      </LandingAppPhone>
    </div>
  </section>
</template>
