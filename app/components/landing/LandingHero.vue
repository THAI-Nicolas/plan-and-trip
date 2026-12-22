<script setup lang="ts">
const { loggedIn } = useUserSession()
const root = useTemplateRef<HTMLElement>('root')

// Au défilement, le cadre se détache des bords, la photo avance moins vite que la page,
// l'aperçu de l'application monte et le texte s'efface
useGsap(root, (gsap) => {
  gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: { trigger: root.value, start: 'top top', end: 'bottom top', scrub: true }
  })
    .fromTo('[data-frame]', { clipPath: 'inset(0% 0% 0% 0% round 0rem)' }, { clipPath: 'inset(0% 5% 6% 5% round 2rem)', duration: 0.6 }, 0)
    .to('[data-photo] img', { yPercent: 28, duration: 1 }, 0)
    .to('[data-text]', { y: 80, opacity: 0, duration: 0.5 }, 0)
    .to('[data-preview]', { y: '-5rem', duration: 0.6 }, 0)
    .to('[data-expense]', { y: '-3rem', duration: 0.6 }, 0)
}, GSAP_QUERIES.desktop)
</script>

<template>
  <!-- svh et non dvh : la photo ne change pas de taille quand la barre du navigateur mobile se replie -->
  <section
    ref="root"
    class="relative"
  >
    <div
      data-frame
      class="relative flex h-[calc(100svh-var(--ui-header-height))] min-h-140 flex-col overflow-hidden bg-primary"
    >
      <div class="absolute inset-0">
        <LandingPhoto
          data-photo
          name="moraine"
          alt="Lac Moraine et montagnes au lever du soleil, au Canada"
          sizes="(min-width: 64rem) max(100vw, 150svh), max(100vw, 75svh)"
          priority
          class="size-full motion-safe:*:[img]:animate-settle loading:*:[img]:animate-none"
        />
      </div>
      <!-- Ombre limitée au texte, pour garder les couleurs de la photo partout ailleurs -->
      <div class="absolute -inset-x-1/2 top-0 mx-auto h-[65svh] max-w-7xl bg-radial-[farthest-side_at_50%_35%] from-ink-950/65 via-ink-950/55 via-50% to-transparent lg:inset-x-0" />

      <UContainer
        data-text
        class="relative flex w-full flex-col items-center px-6 pt-10 text-center sm:pt-[7svh] lg:short:pt-6"
      >
        <h1 class="text-[min(2.25rem,9.2vw)]/10 text-white sm:text-6xl">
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
        <p class="mt-4 text-balance text-white sm:text-lg">
          Itinéraire, budget et dépenses partagées, avec ton groupe.
        </p>
        <UButton
          :to="loggedIn ? '/voyages' : '/inscription'"
          :label="loggedIn ? 'Mes voyages' : 'Créer un compte'"
          size="xl"
          class="mt-7 bg-white px-6 text-primary hover:bg-ink-100 focus-visible:outline-white active:bg-ink-100"
        />
        <!-- Sur mobile, l'en-tête n'a pas la place pour ce lien -->
        <UButton
          v-if="!loggedIn"
          to="/connexion"
          variant="link"
          label="Se connecter"
          class="mt-2 text-white underline underline-offset-4 hover:text-white focus-visible:outline-white active:text-white sm:hidden"
        />
      </UContainer>

      <!-- Dépasse du bas de l'écran, pour découvrir la suite en montant au défilement -->
      <div
        data-preview
        class="relative mx-auto mt-10 -mb-24 min-h-0 w-full max-w-5xl flex-1 px-5 sm:mt-[6svh] sm:px-8"
      >
        <div
          class="relative h-full motion-safe:animate-lift loading:animate-none"
          :style="{ animationDelay: 'calc(var(--entrance-delay, 0s) + 0.2s)' }"
        >
          <LandingAppPreview class="h-full" />
          <LandingAppExpense
            data-expense
            class="absolute top-44 -right-10 hidden lg:flex"
          />
        </div>
      </div>
    </div>
  </section>
</template>
