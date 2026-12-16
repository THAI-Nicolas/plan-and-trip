<script setup lang="ts">
const model = defineModel<string>({ required: true })
const isVisible = ref(false)
</script>

<template>
  <UInput
    v-model="model"
    :type="isVisible ? 'text' : 'password'"
    spellcheck="false"
    class="w-full"
  >
    <template #trailing>
      <UButton
        color="neutral"
        variant="link"
        size="sm"
        :icon="isVisible ? 'i-lucide-eye-off' : 'i-lucide-eye'"
        :aria-label="isVisible ? 'Masquer le mot de passe' : 'Afficher le mot de passe'"
        @click="isVisible = !isVisible"
      />
    </template>
  </UInput>
</template>
