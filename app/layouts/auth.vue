<script setup lang="ts">
const route = useRoute()
const isRegister = computed(() => route.path === '/inscription')
</script>

<template>
  <div class="flex min-h-dvh flex-col lg:grid lg:grid-cols-2 lg:grid-rows-[auto_1fr]">
    <header class="flex px-6 py-5 lg:px-10 lg:py-12">
      <NuxtLink to="/">
        <UiLogo />
      </NuxtLink>
    </header>

    <main class="order-2 flex flex-1 justify-center px-6 py-8 lg:order-none lg:col-start-1 lg:pt-28 lg:short:py-4">
      <div class="w-full max-w-104">
        <slot />
      </div>
    </main>

    <!-- Après le formulaire dans la page, pour le clavier. Sur mobile, le panneau s'affiche au-dessus -->
    <div class="order-1 lg:sticky lg:top-0 lg:order-none lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:h-dvh">
      <AuthRegisterPreview
        v-if="isRegister"
        class="lg:h-full"
      />
      <AuthPlacePhoto
        v-else
        class="hidden h-full lg:block"
      />
    </div>
  </div>
</template>
