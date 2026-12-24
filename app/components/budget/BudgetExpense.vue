<script setup lang="ts">
import type { Expense } from '#shared/types/expense'

const { expense } = defineProps<{ expense: Expense, linkedName?: string }>()
defineEmits<{ edit: [], delete: [] }>()

const caption = computed(() => {
  const { category, subcategory, spentOn } = expense
  const type = subcategory ? getSubcategoryLabels(category)[subcategory] : EXPENSE_CATEGORY_LABELS[category]
  return spentOn ? `${type}, ${formatDay(spentOn)}` : type
})
</script>

<template>
  <div class="flex gap-3 py-4">
    <UIcon
      :name="EXPENSE_ICONS[expense.category]"
      class="mt-0.5 size-5 shrink-0 text-muted"
    />
    <div class="flex min-w-0 flex-1 flex-col gap-1">
      <div class="flex items-baseline justify-between gap-4">
        <p class="min-w-0 font-semibold text-highlighted wrap-anywhere">
          {{ expense.label }}
        </p>
        <p class="shrink-0 font-semibold text-highlighted tabular-nums">
          {{ formatEuros(expense.amountCents) }}
        </p>
      </div>
      <p class="text-muted">
        {{ caption }}
      </p>
      <p
        v-if="linkedName"
        class="wrap-anywhere"
      >
        Itinéraire&nbsp;: {{ linkedName }}
      </p>
      <p
        v-if="expense.bookingReference"
        class="wrap-anywhere"
      >
        Réservation {{ expense.bookingReference }}
      </p>
      <p
        v-if="expense.address"
        class="wrap-anywhere"
      >
        {{ expense.address }}
      </p>
      <p
        v-if="expense.notes"
        class="whitespace-pre-line wrap-anywhere"
      >
        {{ expense.notes }}
      </p>
    </div>
    <UiEntryMenu
      :entry-name="expense.label"
      @edit="$emit('edit')"
      @delete="$emit('delete')"
    />
  </div>
</template>
