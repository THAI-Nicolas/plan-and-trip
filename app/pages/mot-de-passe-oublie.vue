<script setup lang="ts">
definePageMeta({ layout: 'auth' })
useHead({ title: 'Mot de passe oublié' })

const route = useRoute()
</script>

<template>
  <div class="flex flex-col gap-6">
    <div class="flex flex-col gap-3">
      <h1>Mot de passe oublié</h1>
      <p>
        Bientôt disponible. En attendant, regarde si ton mot de passe est enregistré dans ton navigateur ou sur ton téléphone.
      </p>
    </div>

    <UButton
      :to="{ path: '/connexion', query: route.query }"
      size="xl"
      block
      label="Retour à la connexion"
    />
  </div>
</template>
