<script setup lang="ts">
import type { Todo } from '#shared/types/todo'
import type { TripMember } from '#shared/types/trip'

const { todo, members, currentUserId } = defineProps<{
  todo: Todo
  members: TripMember[]
  currentUserId?: string
  canManage: boolean
}>()
defineEmits<{ toggle: [isDone: boolean], edit: [], delete: [] }>()

const isShared = computed(() => todo.visibility === 'shared' && members.length > 1)
// La personne à montrer : celle qui a coché, sinon celle qui a ajouté
const person = computed(() => todo.doneById && todo.doneByName
  ? { id: todo.doneById, name: todo.doneByName, action: 'Cochée' }
  : { id: todo.authorId, name: todo.authorName, action: 'Ajoutée' })
const member = computed(() => members.find(({ id }) => id === person.value.id))

const caption = computed(() => {
  if (!isShared.value) return undefined
  const { id, name, action } = person.value
  if (id === currentUserId) return `${action} par toi`
  return `${action} par ${name}${member.value ? '' : ', ancien membre'}`
})
</script>

<template>
  <div class="flex gap-4">
    <!-- Le texte couvre toute la ligne, plus facile à toucher que la case -->
    <UCheckbox
      :model-value="todo.isDone"
      :description="caption"
      size="xl"
      class="min-w-0 flex-1"
      :ui="{
        container: 'my-3',
        wrapper: 'min-w-0 ms-3',
        description: 'pb-3 wrap-anywhere',
        label: [caption ? 'pt-3' : 'py-3', 'font-normal wrap-anywhere after:absolute after:inset-0', todo.isDone && 'text-muted line-through']
      }"
      @update:model-value="$emit('toggle', $event === true)"
    >
      <template #label>
        {{ todo.content }}
      </template>
    </UCheckbox>
    <div class="flex shrink-0 items-start gap-2 py-2">
      <UiUserAvatar
        v-if="isShared && member"
        :user="member"
        aria-hidden="true"
      />
      <!-- Garde la place du menu, sinon les photos ne s'alignent plus d'une ligne à l'autre -->
      <div class="flex min-w-8 pointer-coarse:min-w-11">
        <UiEntryMenu
          v-if="canManage"
          :entry-name="todo.content"
          @edit="$emit('edit')"
          @delete="$emit('delete')"
        />
      </div>
    </div>
  </div>
</template>
