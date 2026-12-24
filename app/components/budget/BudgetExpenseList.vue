<script setup lang="ts">
import type { Expense } from '#shared/types/expense'

const { itineraryItems } = defineProps<{ expenses?: Expense[], itineraryItems: ItineraryItem[] }>()
defineEmits<{ edit: [expense: Expense], delete: [expense: Expense] }>()

const getLinkedName = ({ linkedItem }: Expense) => itineraryItems.find(({ id }) => id === linkedItem?.id)?.name
</script>

<template>
  <ul
    v-if="expenses"
    class="divide-y divide-default"
  >
    <li
      v-for="expense in expenses"
      :key="expense.id"
    >
      <BudgetExpense
        :expense="expense"
        :linked-name="getLinkedName(expense)"
        @edit="$emit('edit', expense)"
        @delete="$emit('delete', expense)"
      />
    </li>
  </ul>
  <div
    v-else
    aria-hidden="true"
    class="flex flex-col gap-4"
  >
    <USkeleton
      v-for="index in 3"
      :key="index"
      class="h-14"
    />
  </div>
</template>
