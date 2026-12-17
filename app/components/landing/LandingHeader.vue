<script setup lang="ts">
const { loggedIn } = useUserSession()

// Transparent et écrit en blanc en haut de l'accueil, sur la photo du premier écran
const route = useRoute()
const isAtTop = ref(true)
const isOverHero = computed(() => route.path === '/' && isAtTop.value)

function updateIsAtTop() {
  isAtTop.value = window.scrollY < 8
}

onMounted(() => {
  updateIsAtTop()
  window.addEventListener('scroll', updateIsAtTop, { passive: true })
})

onBeforeUnmount(() => window.removeEventListener('scroll', updateIsAtTop))
</script>

<template>
  <UHeader
    :toggle="false"
    class="transition-colors"
    :class="isOverHero && 'border-transparent bg-transparent'"
    :ui="{ container: 'px-6' }"
  >
    <template #left>
      <NuxtLink
        to="/"
        class="flex items-center rounded-sm outline-offset-4 focus-visible:outline-2 pointer-coarse:min-h-11"
        :class="isOverHero ? 'outline-white' : 'outline-primary'"
      >
        <UiLogo
          animated
          :class="isOverHero && '[&_g]:fill-white'"
        />
      </NuxtLink>
    </template>

    <nav aria-label="Sections de la page">
      <ul class="flex gap-6">
        <li
          v-for="section in LANDING_SECTIONS"
          :key="section.to"
        >
          <ULink
            :to="section.to"
            class="text-sm font-semibold underline-offset-4 hover:underline"
            :class="isOverHero ? 'text-white outline-white' : 'text-highlighted'"
          >
            {{ section.label }}
          </ULink>
        </li>
      </ul>
    </nav>

    <template #right>
      <!-- En haut de l'accueil, le bouton principal est déjà dans le premier écran -->
      <UButton
        v-if="!loggedIn"
        to="/connexion"
        :variant="isOverHero ? 'outline' : 'ghost'"
        label="Se connecter"
        :class="isOverHero && 'bg-transparent text-white ring-white/70 hover:bg-white/15 focus-visible:ring-white active:bg-white/15'"
      />
      <Transition
        enter-active-class="transition-opacity"
        enter-from-class="opacity-0"
      >
        <UButton
          v-if="!isOverHero"
          :to="loggedIn ? '/voyages' : '/inscription'"
          :label="loggedIn ? 'Mes voyages' : 'Créer un compte'"
          :class="!loggedIn && 'hidden sm:inline-flex'"
        />
      </Transition>
    </template>
  </UHeader>
</template>
