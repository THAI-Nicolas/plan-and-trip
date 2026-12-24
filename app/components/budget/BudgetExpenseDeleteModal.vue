<script setup lang="ts">
import type { Expense } from '#shared/types/expense'

const { expense } = defineProps<{
  expense: Expense
  remove: (expense: Expense) => Promise<void>
}>()

const isOpen = defineModel<boolean>('open', { required: true })
</script>

<template>
  <UiDeleteModal
    v-model:open="isOpen"
    title="Supprimer la dépense"
    :description="`«\u00A0${expense.label}\u00A0» sera supprimée définitivement.`"
    success-message="Dépense supprimée."
    :remove="() => remove(expense)"
  />
</template>
