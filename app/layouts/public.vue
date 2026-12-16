<template>
  <div class="flex min-h-dvh flex-col">
    <header>
      <UContainer class="flex px-6 py-6">
        <NuxtLink to="/">
          <UiLogo />
        </NuxtLink>
      </UContainer>
    </header>

    <main class="flex flex-1 flex-col">
      <slot />
    </main>
  </div>
</template>
