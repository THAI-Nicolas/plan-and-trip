<script setup lang="ts">
import type { DropdownMenuItem } from '@nuxt/ui'

const { data: user } = useCurrentUser()
const { logout } = useAuth()
const toast = useToast()

const items = computed<DropdownMenuItem[][]>(() => [
  [{ type: 'label', label: user.value?.displayName, description: user.value?.email }],
  [{ label: 'Profil', to: '/profil' }],
  [{ label: 'Se déconnecter', onSelect: onLogout }]
])

async function onLogout() {
  try {
    await logout()
  } catch (error) {
    toast.add({ title: getApiErrorMessage(error), color: 'error' })
  }
}
</script>

<template>
  <div
    v-if="user"
    class="flex items-center gap-3"
  >
    <UBadge
      :label="PLAN_LABELS[user.plan]"
      color="neutral"
      variant="soft"
      class="hidden sm:inline-flex"
    />
    <UDropdownMenu
      :items="items"
      :content="{ align: 'end' }"
      :ui="{ content: 'min-w-48 max-w-72' }"
    >
      <UButton
        color="neutral"
        variant="ghost"
        trailing-icon="i-lucide-chevron-down"
        aria-label="Menu du compte"
        class="px-1.5"
      >
        <UAvatar
          :alt="user.displayName"
          size="md"
          :ui="{ fallback: 'font-semibold text-primary' }"
        />
      </UButton>
    </UDropdownMenu>
  </div>
</template>
