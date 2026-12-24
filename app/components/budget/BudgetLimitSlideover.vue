<script setup lang="ts">
import { budgetLimitSchema, newBudgetLimitSchema } from '#shared/schemas/budget-limit'

const { limitCents, save } = defineProps<{
  limitCents: number | null
  save: (limitCents: number | null) => Promise<void>
}>()

const isOpen = defineModel<boolean>('open', { required: true })

const createForm = (): { limitCents?: number | null } => ({ limitCents })
const state = ref(createForm())
// Fixé à l'ouverture : le plafond enregistré arrive avant la fermeture, et changerait le titre et le message
const isNew = ref(true)

watch(isOpen, (open) => {
  if (!open) return
  state.value = createForm()
  isNew.value = limitCents === null
})

const texts = computed(() => isNew.value
  ? { title: 'Fixer un plafond', submitLabel: 'Fixer le plafond', successMessage: 'Plafond fixé.' }
  : {
      title: 'Modifier le plafond',
      submitLabel: 'Enregistrer',
      successMessage: state.value.limitCents === null ? 'Plafond retiré.' : 'Plafond enregistré.'
    })
</script>

<template>
  <UiFormSlideover
    v-model:open="isOpen"
    v-bind="texts"
    :schema="isNew ? newBudgetLimitSchema : budgetLimitSchema"
    :state="state"
    :save="input => save(input.limitCents)"
  >
    <UFormField
      name="limitCents"
      label="Plafond"
      :help="isNew ? undefined : 'Vide le champ pour retirer le plafond.'"
      size="lg"
    >
      <UiEurosInput
        v-model="state.limitCents"
        autofocus
      />
    </UFormField>
  </UiFormSlideover>
</template>
