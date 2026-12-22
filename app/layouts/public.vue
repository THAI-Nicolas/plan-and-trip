<template>
  <div class="flex min-h-dvh flex-col [--ui-header-height:4.5rem] lg:[--ui-header-height:5rem]">
    <a
      href="#contenu"
      class="sr-only rounded-md bg-primary font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-6 focus:z-100 focus:px-4 focus:py-3"
    >
      Aller au contenu
    </a>

    <LandingHeader />

    <main
      id="contenu"
      tabindex="-1"
      class="flex flex-1 flex-col outline-none"
    >
      <slot />
    </main>

    <LandingFooter />
  </div>
</template>
