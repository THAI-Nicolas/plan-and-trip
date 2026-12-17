<script setup lang="ts">
const { loggedIn } = useUserSession()

// Transparent en haut de l'accueil, pour laisser voir la photo du premier écran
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
        class="flex items-center rounded-sm outline-offset-4 focus-visible:outline-2 focus-visible:outline-primary pointer-coarse:min-h-11"
      >
        <UiLogo animated />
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
            class="text-sm font-medium text-highlighted underline-offset-4 hover:underline"
          >
            {{ section.label }}
          </ULink>
        </li>
      </ul>
    </nav>

    <!-- En haut de l'accueil, ces boutons sont déjà dans le premier écran -->
    <template #right>
      <Transition
        enter-active-class="transition-opacity"
        enter-from-class="opacity-0"
      >
        <div
          v-if="!isOverHero"
          class="flex items-center gap-1.5"
        >
          <UButton
            v-if="loggedIn"
            to="/voyages"
            label="Mes voyages"
          />
          <template v-else>
            <UButton
              to="/connexion"
              variant="ghost"
              label="Se connecter"
              class="hidden sm:inline-flex"
            />
            <UButton
              to="/inscription"
              label="Créer un compte"
            />
          </template>
        </div>
      </Transition>
    </template>
  </UHeader>
</template>
