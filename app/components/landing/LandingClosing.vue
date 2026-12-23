<script setup lang="ts">
const { loggedIn } = useUserSession()
const root = useTemplateRef<HTMLElement>('root')
const viewer = DEMO_MEMBERS.lea

// Le téléphone monte un peu plus vite que la page
useGsap(root, (gsap) => {
  gsap.from('[data-phone]', {
    y: '9rem',
    ease: 'none',
    scrollTrigger: { trigger: root.value, start: 'top bottom', end: 'bottom bottom', scrub: true }
  })
}, GSAP_QUERIES.desktop)
</script>

<template>
  <!-- Fond à la couleur de Léa : c'est son écran que montre le téléphone -->
  <section
    ref="root"
    class="grid gap-14 overflow-hidden px-6 pt-18 lg:grid-cols-[1.4fr_1fr] lg:gap-10 lg:px-10 lg:pt-26"
    :class="USER_COLOR_CLASSES[viewer.color]"
  >
    <div class="flex flex-col items-start gap-8 lg:justify-between lg:pb-18">
      <h2 class="text-hero text-inherit">
        Crée ton premier voyage
      </h2>
      <UButton
        :to="loggedIn ? '/voyages' : '/inscription'"
        :label="loggedIn ? 'Mes voyages' : 'Créer un compte'"
        size="xl"
        class="bg-white text-primary hover:bg-ink-100 focus-visible:outline-white active:bg-ink-100"
      />
    </div>
    <LandingAppPhone
      data-phone
      role="img"
      :aria-label="`Les voyages de ${viewer.displayName} sur un téléphone`"
      class="mx-auto h-120 w-full max-w-88 lg:h-152"
    >
      <template #header>
        <div class="mb-5 flex items-center justify-between gap-3">
          <p class="font-display text-2xl font-bold tracking-tight text-highlighted">
            Mes voyages
          </p>
          <UiUserAvatar :user="viewer" />
        </div>
      </template>
      <LandingAppTrips />
    </LandingAppPhone>
  </section>
</template>
