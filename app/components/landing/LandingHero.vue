<script setup lang="ts">
const { loggedIn } = useUserSession()
</script>

<template>
  <!-- svh et non dvh : la photo ne change pas de taille quand la barre du navigateur mobile se replie -->
  <section class="relative -mt-(--ui-header-height) flex min-h-svh flex-col pt-(--ui-header-height)">
    <!-- Sur ordinateur, le texte est posé sur le ciel de la photo. En dessous, la photo suit le texte. -->
    <UContainer class="relative z-10 w-full px-6 pt-8 pb-10 sm:pt-16 lg:pt-14 lg:short:pt-6">
      <h1 class="text-4xl sm:text-6xl">
        Planifie ton voyage,
        <br>seul ou en groupe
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
      name="lauterbrunnen"
      alt="Village de Lauterbrunnen et sa cascade, en Suisse"
      sizes="(min-width: 64rem) max(100vw, 150svh), 100vw"
      priority
      class="min-h-72 flex-1 lg:absolute lg:inset-0"
    />
  </section>
</template>
