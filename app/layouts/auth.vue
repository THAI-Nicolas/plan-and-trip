<template>
  <div class="grid min-h-dvh lg:grid-cols-2">
    <div class="flex flex-col">
      <header class="flex px-4 py-6 sm:px-6 lg:px-13 lg:py-12">
        <NuxtLink to="/">
          <UiLogo />
        </NuxtLink>
      </header>

      <main class="flex flex-1 justify-center px-4 py-8 sm:px-6 lg:pt-28">
        <div class="w-full max-w-104">
          <slot />
        </div>
      </main>
    </div>

    <AuthPlacePhoto class="sticky top-0 hidden h-dvh lg:block" />
  </div>
</template>
