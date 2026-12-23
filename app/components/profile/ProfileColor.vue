<script setup lang="ts">
import type { RadioGroupItem } from '@nuxt/ui'
import type { UserIdentity } from '#shared/types/auth'

const { user, save } = defineProps<{
  user: UserIdentity
  save: (color: UserColor) => Promise<void>
}>()

const colors = USER_COLORS.map(color => ({ value: color, label: USER_COLOR_LABELS[color] })) satisfies RadioGroupItem[]

const toast = useToast()
const selected = ref(user.color)
let savedColor = user.color
let isSaving = false

// Enregistre un choix à la fois. Au clavier, on passe vite d'une couleur à l'autre : seule la dernière compte.
async function onChange() {
  if (isSaving) return
  isSaving = true
  try {
    while (selected.value !== savedColor) {
      const color = selected.value
      await save(color)
      savedColor = color
    }
    toast.add({ title: 'Couleur enregistrée.', color: 'success' })
  } catch (error) {
    selected.value = savedColor
    toast.add({ title: getApiErrorMessage(error), color: 'error' })
  }
  isSaving = false
}
</script>

<template>
  <UiFormSection
    title="Couleur"
    description="Elle aide les autres membres à te reconnaître. Si elle est déjà prise dans un voyage, tu en auras une autre pour ce voyage."
  >
    <URadioGroup
      v-model="selected"
      legend="Couleur"
      :items="colors"
      variant="card"
      indicator="hidden"
      :ui="{
        legend: 'sr-only',
        fieldset: 'grid grid-cols-2 gap-3 sm:grid-cols-4',
        item: 'cursor-pointer p-3 has-data-[state=checked]:ring-2 has-data-[state=checked]:ring-primary has-focus-visible:ring-offset-2',
        label: 'flex items-center gap-3 sm:flex-col sm:gap-2'
      }"
      @update:model-value="onChange"
    >
      <!-- Aperçu de sa propre pastille dans chaque couleur -->
      <template #label="{ item }">
        <UiUserAvatar
          :user="{ ...user, color: item.value }"
          size="xl"
          aria-hidden="true"
        />
        {{ item.label }}
      </template>
    </URadioGroup>
  </UiFormSection>
</template>
