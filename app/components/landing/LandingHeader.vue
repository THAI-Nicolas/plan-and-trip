<script setup lang="ts">
const { loggedIn } = useUserSession()
</script>

<template>
  <UHeader
    :toggle="false"
    :ui="{ container: 'px-6' }"
  >
    <template #left>
      <NuxtLink to="/">
        <UiLogo />
      </NuxtLink>
    </template>

    <template #right>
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
          class="-me-2.5 sm:me-0"
        />
        <!-- Sur mobile, ce bouton est déjà dans la page -->
        <UButton
          to="/inscription"
          label="Créer un compte"
          class="hidden sm:inline-flex"
        />
      </template>
    </template>
  </UHeader>
</template>
