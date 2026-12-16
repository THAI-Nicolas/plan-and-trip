<script setup lang="ts">
const { loggedIn } = useUserSession()
const root = useTemplateRef<HTMLElement>('root')

// Au défilement, la photo se détache des bords, avance moins vite que la page, et le texte s'efface
useGsap(root, (gsap) => {
  gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: { trigger: root.value, start: 'top top', end: 'bottom top', scrub: true }
  })
    .fromTo('[data-photo]', { clipPath: 'inset(0% 0% 0% 0% round 0rem)' }, { clipPath: 'inset(0% 5% 6% 5% round 2rem)', duration: 0.6 }, 0)
    .to('[data-photo] img', { yPercent: 28, duration: 1 }, 0)
    .to('[data-text]', { y: 80, opacity: 0, duration: 0.5 }, 0)
}, GSAP_QUERIES.desktop)
</script>

<template>
  <!-- svh et non dvh : la photo ne change pas de taille quand la barre du navigateur mobile se replie -->
  <section
    ref="root"
    class="relative -mt-(--ui-header-height) flex min-h-svh flex-col pt-(--ui-header-height)"
  >
    <!-- Sur ordinateur, le texte est posé sur le ciel de la photo. En dessous, la photo suit le texte. -->
    <UContainer
      data-text
      class="relative z-10 w-full px-6 pt-8 pb-10 sm:pt-16 lg:pt-14 lg:short:pt-6"
    >
      <h1 class="text-4xl sm:text-6xl">
        <!-- L'entrée attend la fin de l'écran de chargement. La marge du bas évite de couper les jambages (p, g) pendant l'animation -->
        <span
          v-for="(line, i) in ['Planifie ton voyage,', 'seul ou en groupe']"
          :key="line"
          class="-mb-2 block overflow-hidden pb-2"
        >
          <span
            class="block motion-safe:animate-rise loading:animate-none"
            :style="{ animationDelay: `calc(var(--entrance-delay, 0s) + ${i * 0.1}s)` }"
          >{{ line }}{{ ' ' }}</span>
        </span>
      </h1>
      <p class="mt-4 text-highlighted sm:text-lg">
        Gratuit jusqu'à 3 voyages.
      </p>

      <UButton
        v-if="loggedIn"
        to="/voyages"
        size="xl"
        label="Mes voyages"
        class="mt-8 sm:px-5"
      />
      <div
        v-else
        class="mt-8 flex flex-col gap-3 sm:flex-row"
      >
        <UButton
          to="/inscription"
          size="xl"
          label="Créer un compte"
          class="justify-center sm:px-5"
        />
        <UButton
          to="/connexion"
          size="xl"
          variant="outline"
          label="Se connecter"
          class="justify-center sm:px-5"
        />
      </div>
    </UContainer>

    <LandingPhoto
      data-photo
      name="zermatt"
      alt="Sommet enneigé du Cervin au-dessus de Zermatt, en Suisse"
      sizes="(min-width: 64rem) max(100vw, 150svh), 100vw"
      priority
      class="min-h-72 flex-1 motion-safe:*:[img]:animate-settle loading:*:[img]:animate-none lg:absolute lg:inset-0 lg:min-h-0"
    />
  </section>
</template>
