<template>
  <div class="grid min-h-dvh lg:grid-cols-2">
    <div class="flex flex-col">
      <header class="flex px-6 py-6 lg:px-13 lg:py-12">
        <NuxtLink to="/">
          <UiLogo />
        </NuxtLink>
      </header>

      <main class="flex flex-1 justify-center px-6 py-8 lg:pt-28 lg:short:py-4">
        <div class="w-full max-w-104">
          <slot />
        </div>
      </main>
    </div>

    <AuthPlacePhoto class="sticky top-4 my-4 me-4 hidden h-[calc(100dvh-2rem)] rounded-2xl lg:block" />
  </div>
</template>
