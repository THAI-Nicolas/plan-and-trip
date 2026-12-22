<script setup lang="ts">
const { lea, karim, tom } = DEMO_MEMBERS

const todos = ref([
  { label: 'Tente', author: tom, done: true },
  { label: 'Billets de train', author: lea, done: true },
  { label: 'Lampe frontale', author: tom, done: false },
  { label: 'Assurance voyage', author: karim, done: false }
])
</script>

<template>
  <!-- Fond à la couleur de Tom, qui prépare les affaires dans tout l'exemple -->
  <div
    class="px-6 py-18 lg:px-10 lg:py-26"
    :class="USER_COLOR_CLASSES[tom.color]"
  >
    <h2 class="text-section lg:text-[clamp(2.75rem,4.4vw,4.25rem)]">
      Coche ce qui est prêt
    </h2>
    <p class="mt-4 max-w-md text-lg text-balance leading-snug lg:text-xl lg:leading-snug">
      Tes listes sont privées ou partagées avec le groupe.
    </p>
    <ul
      aria-label="Liste d'exemple"
      class="mt-10 border-b-2 border-primary"
    >
      <li
        v-for="todo in todos"
        :key="todo.label"
        class="flex items-center gap-4 border-t-2 border-primary"
      >
        <!-- Le nom couvre toute la ligne, plus facile à toucher que la case -->
        <UCheckbox
          v-model="todo.done"
          class="flex-1 items-center"
          :ui="{
            base: 'size-7 rounded-full ring-2 ring-primary focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-primary',
            icon: 'size-5',
            container: 'h-auto',
            wrapper: 'ms-4',
            label: ['py-4 after:absolute after:inset-0 text-xl font-semibold text-highlighted decoration-2', todo.done && 'line-through']
          }"
        >
          <template #label>
            {{ todo.label }}
          </template>
        </UCheckbox>
        <UiUserAvatar
          :user="todo.author"
          class="ring-2 ring-white"
        />
      </li>
    </ul>
  </div>
</template>
