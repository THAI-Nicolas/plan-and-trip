<script setup lang="ts">
// En centimes. Champ vide : null. Saisie incomprise : undefined, que le schéma refuse
const cents = defineModel<number | null>()

const text = ref(cents.value == null ? '' : toEurosInput(cents.value))

watch(text, (value) => {
  cents.value = value.trim() ? parseEuros(value) : null
})
</script>

<template>
  <UInput
    v-model="text"
    inputmode="decimal"
    autocomplete="off"
    class="w-full"
  >
    <template #trailing>
      <span class="text-muted">€</span>
    </template>
  </UInput>
</template>
