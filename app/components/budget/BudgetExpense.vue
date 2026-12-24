<script setup lang="ts">
import type { Expense } from '#shared/types/expense'

const { expense } = defineProps<{ expense: Expense, linkedName?: string }>()
defineEmits<{ toggle: [isChecked: boolean], edit: [], delete: [] }>()

const checkboxId = useId()

const caption = computed(() => {
  const type = getExpenseTypeLabel(expense)
  return expense.spentOn ? `${type}, ${formatDay(expense.spentOn)}` : type
})
</script>

<template>
  <div class="flex gap-3 py-4">
    <UCheckbox
      v-if="expense.category === 'equipment'"
      :id="checkboxId"
      :model-value="expense.isChecked"
      size="xl"
      @update:model-value="$emit('toggle', $event === true)"
    />
    <UIcon
      v-else
      :name="EXPENSE_ICONS[expense.category]"
      class="mt-0.5 size-5 shrink-0 text-muted"
    />
    <div class="flex min-w-0 flex-1 flex-col gap-1">
      <div class="flex items-baseline justify-between gap-4">
        <label
          v-if="expense.category === 'equipment'"
          :for="checkboxId"
          class="min-w-0 flex-1 cursor-pointer font-semibold text-highlighted wrap-anywhere pointer-coarse:-my-2.5 pointer-coarse:py-2.5"
        >
          {{ expense.label }}
        </label>
        <p
          v-else
          class="min-w-0 font-semibold text-highlighted wrap-anywhere"
        >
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
