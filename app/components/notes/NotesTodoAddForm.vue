<script setup lang="ts">
import type { FormSubmitEvent } from '@nuxt/ui'
import type { Todo, TodoInput } from '#shared/types/todo'
import { TODO_CONTENT_MAX_LENGTH, todoSchema } from '#shared/schemas/todo'

const { add } = defineProps<{
  canShare: boolean
  add: (input: TodoInput) => Promise<void>
}>()
const visibility = defineModel<Todo['visibility']>('visibility', { required: true })

const toast = useToast()
const form = useTemplateRef('form')
const state = reactive({ content: '', visibility })
const isAdding = ref(false)

// L'erreur disparaît dès que la saisie est corrigée
watch(state, () => {
  if (form.value?.getErrors().length) form.value.validate({ silent: true })
})

async function onSubmit(event: FormSubmitEvent<TodoInput>) {
  // Deux envois dans le même instant créeraient deux tâches
  if (isAdding.value) return
  isAdding.value = true

  try {
    await add(event.data)
    state.content = ''
  } catch (error) {
    if (showApiFieldErrors(form.value, error)) return
    toast.add({ title: getApiErrorMessage(error), color: 'error' })
  } finally {
    isAdding.value = false
  }
}
</script>

<template>
  <!-- Sans loading-auto, le champ garde le focus : on peut ajouter plusieurs tâches à la suite -->
  <UForm
    ref="form"
    :schema="todoSchema"
    :state="state"
    :validate-on="[]"
    :loading-auto="false"
    method="post"
    class="flex flex-col gap-3"
    @submit="onSubmit"
    @error="focusFirstError"
  >
    <div class="flex items-start gap-3">
      <UFormField
        name="content"
        label="Nouvelle tâche"
        :hint="getLengthHint(state.content, TODO_CONTENT_MAX_LENGTH)"
        size="lg"
        class="min-w-0 flex-1"
      >
        <UInput
          v-model="state.content"
          autocomplete="off"
          enterkeyhint="done"
          class="w-full"
        />
      </UFormField>
      <UButton
        type="submit"
        size="lg"
        label="Ajouter"
        class="mt-6"
      />
    </div>
    <NotesTodoShareField
      v-if="canShare"
      v-model="visibility"
    />
  </UForm>
</template>
