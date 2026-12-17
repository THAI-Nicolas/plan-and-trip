<script setup lang="ts">
const { loggedIn } = useUserSession()
const root = useTemplateRef<HTMLElement>('root')

// À l'inverse du premier écran, la photo s'agrandit jusqu'aux bords
useGsap(root, (gsap) => {
  gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: { trigger: root.value, start: 'top bottom', end: 'top top', scrub: true }
  })
    .fromTo('[data-photo]', { clipPath: 'inset(0% 12% 0% 12% round 2rem)' }, { clipPath: 'inset(0% 0% 0% 0% round 0rem)' }, 0)
    .from('[data-photo] img', { scale: 1.15, transformOrigin: 'bottom' }, 0)
}, GSAP_QUERIES.desktop)
</script>

<template>
  <section
    ref="root"
    class="relative flex min-h-svh flex-col justify-end"
  >
    <div class="absolute inset-0">
      <!-- Fond foncé pour que le texte reste lisible pendant le chargement -->
      <LandingPhoto
        data-photo
        name="manarola"
        alt="Maisons colorées de Manarola sur la falaise, au coucher du soleil"
        sizes="max(100vw, 150svh)"
        class="size-full bg-primary *:[img]:object-[62%_100%]"
      />
    </div>

    <!-- Le texte est posé sur la mer, la partie la plus sombre de la photo -->
    <UContainer class="relative flex w-full flex-col items-start gap-6 px-6 pb-12 sm:flex-row sm:items-end sm:justify-between sm:pb-14">
      <h2 class="text-3xl text-balance text-white sm:text-5xl">
        Crée ton premier voyage
      </h2>
      <UButton
        :to="loggedIn ? '/voyages' : '/inscription'"
        :label="loggedIn ? 'Mes voyages' : 'Créer un compte'"
        size="xl"
        class="w-full justify-center bg-white text-primary hover:bg-navy-100 focus-visible:outline-white active:bg-navy-100 sm:w-auto sm:px-5"
      />
    </UContainer>
  </section>
</template>
