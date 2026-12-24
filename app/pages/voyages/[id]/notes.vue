<script setup lang="ts">
useHead({ title: 'Notes du voyage' })

const { data: trip } = useTrip()
const { data: todos, error } = useTodos()

const isGroup = computed(() => !!trip.value && trip.value.members.length > 1)
</script>

<template>
  <section class="flex max-w-2xl flex-col gap-4">
    <div class="flex flex-col gap-1">
      <h2>Tâches</h2>
      <p
        v-if="isGroup"
        class="text-muted"
      >
        Toi seul vois cette liste.
      </p>
    </div>
    <UAlert
      v-if="error"
      color="error"
      variant="subtle"
      role="alert"
      title="Tes tâches ne s'affichent pas. Recharge la page."
    />
    <NotesTodoList
      v-else
      :todos="todos"
    />
  </section>
</template>
