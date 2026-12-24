<script setup lang="ts">
useHead({ title: 'Budget du voyage' })

const { data: trip } = useTrip()
const { data: user } = useCurrentUser()
const me = computed(() => trip.value?.members.find(({ id }) => id === user.value?.id))
const { data: expenses, error, totalCents } = useExpenses()

const title = computed(() => {
  const count = expenses.value?.length
  if (!count) return 'Dépenses'
  return count > 1 ? `${count} dépenses` : '1 dépense'
})
</script>

<template>
  <div
    v-if="trip && me"
    class="flex max-w-2xl flex-col gap-8"
  >
    <UAlert
      v-if="error"
      color="error"
      variant="subtle"
      role="alert"
      title="Ton budget ne s'affiche pas. Recharge la page."
    />
    <template v-else>
      <BudgetTotal
        :total-cents="totalCents"
        :color="me.color"
        :is-group="trip.members.length > 1"
      />
      <section class="flex flex-col gap-4">
        <h2>{{ title }}</h2>
        <UEmpty
          v-if="expenses?.length === 0"
          title="Pas encore de dépense."
        />
        <BudgetExpenseList
          v-else
          :expenses="expenses"
        />
      </section>
    </template>
  </div>
</template>
