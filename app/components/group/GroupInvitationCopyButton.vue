<script setup lang="ts">
const { code } = defineProps<{ code: string }>()

const toast = useToast()

async function copyLink() {
  try {
    await navigator.clipboard.writeText(getInvitationUrl(code))
    toast.add({ title: 'Lien copié.', color: 'success' })
  } catch {
    toast.add({ title: `Le lien n'a pas pu être copié. Donne plutôt le code ${code}.`, color: 'error' })
  }
}
</script>

<template>
  <UButton
    label="Copier le lien"
    @click="copyLink"
  />
</template>
