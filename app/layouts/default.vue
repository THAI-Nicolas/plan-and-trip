<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const items: NavigationMenuItem[] = [
  { label: 'Mes voyages', to: '/voyages', exact: true }
]
</script>

<template>
  <div>
    <UHeader
      :toggle="false"
      :ui="{ left: 'gap-4' }"
    >
      <template #left>
        <NuxtLink to="/voyages">
          <UiLogo />
        </NuxtLink>
        <UNavigationMenu
          :items="items"
          class="hidden sm:flex"
        />
      </template>
      <template #right>
        <AuthUserMenu />
      </template>
    </UHeader>

    <UMain>
      <UContainer class="py-6 sm:py-8">
        <slot />
      </UContainer>
    </UMain>
  </div>
</template>
