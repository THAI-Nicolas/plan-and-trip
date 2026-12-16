<script setup lang="ts">
definePageMeta({ layout: 'public' })

const { loggedIn } = useUserSession()
</script>

<template>
  <UContainer class="flex flex-1 flex-col items-center justify-center gap-8 px-6 py-8 text-center">
    <div class="flex flex-col gap-3">
      <h1>Prépare ton voyage</h1>
      <p class="text-muted">
        Organise tes étapes, ton budget et tes notes. Pars seul ou en groupe.
      </p>
    </div>

    <UButton
      v-if="loggedIn"
      to="/voyages"
      size="lg"
      label="Mes voyages"
    />
    <div
      v-else
      class="flex w-full flex-col gap-3 sm:w-auto sm:flex-row"
    >
      <UButton
        to="/inscription"
        size="lg"
        label="Créer un compte"
        class="justify-center"
      />
      <UButton
        to="/connexion"
        size="lg"
        variant="outline"
        label="Se connecter"
        class="justify-center"
      />
    </div>
  </UContainer>
</template>
