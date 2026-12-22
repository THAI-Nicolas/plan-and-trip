<template>
  <!-- Téléphone coupé par le bas de son bloc. Le contenu est celui d'un écran de l'application -->
  <div class="overflow-hidden rounded-t-4xl border-6 border-b-0 border-primary bg-default px-5 text-default pt-5">
    <LandingAppHeader
      compact
      class="-mx-5 border-b border-default px-5 pb-4"
    />
    <slot />
  </div>
</template>
