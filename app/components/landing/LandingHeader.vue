<script setup lang="ts">
const { loggedIn } = useUserSession()
</script>

<template>
  <UHeader
    :toggle="false"
    :ui="{
      root: 'border-0 bg-default backdrop-blur-none',
      container: 'max-w-none px-6 lg:px-10',
      right: 'gap-2'
    }"
  >
    <template #left>
      <NuxtLink
        to="/"
        class="flex items-center rounded-sm outline-offset-4 outline-primary focus-visible:outline-2 pointer-coarse:min-h-11"
      >
        <UiLogo animated />
      </NuxtLink>
    </template>

    <template #right>
      <nav
        aria-label="Sections de la page"
        class="hidden lg:block"
      >
        <ul class="flex gap-2">
          <li
            v-for="section in LANDING_SECTIONS"
            :key="section.to"
          >
            <UButton
              :to="section.to"
              :label="section.label"
              variant="ghost"
            />
          </li>
        </ul>
      </nav>
      <!-- Sur mobile, la place manque : ce lien est dans le premier écran et sur la page d'inscription -->
      <UButton
        v-if="!loggedIn"
        to="/connexion"
        variant="ghost"
        label="Se connecter"
        class="hidden sm:inline-flex"
      />
      <UButton
        :to="loggedIn ? '/voyages' : '/inscription'"
        :label="loggedIn ? 'Mes voyages' : 'Créer un compte'"
      />
    </template>
  </UHeader>
</template>
