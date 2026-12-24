<script setup lang="ts" generic="Schema extends FormSchema">
import type { FormSchema, FormState, FormSubmitEvent, InferOutput } from '@nuxt/ui'

const { state, successMessage, save } = defineProps<{
  title: string
  submitLabel: string
  successMessage: string
  schema: Schema
  state: FormState<Schema>
  save: (input: InferOutput<Schema>) => Promise<void>
}>()
const emit = defineEmits<{ saved: [] }>()

const isOpen = defineModel<boolean>('open', { required: true })

const toast = useToast()
const formId = useId()
const form = useTemplateRef('form')
const isSaving = ref(false)

// Une date choisie sans son heure n'est pas encore une erreur : rien n'est signalé avant le premier envoi
watch(() => state, () => {
  if (form.value?.getErrors().length) form.value.validate({ silent: true })
}, { deep: true })

async function onSubmit(event: FormSubmitEvent<InferOutput<Schema>>) {
  // Deux envois dans le même instant créeraient deux éléments
  if (isSaving.value) return
  isSaving.value = true

  try {
    await save(event.data)
    isOpen.value = false
    emit('saved')
    toast.add({ title: successMessage, color: 'success' })
  } catch (error) {
    if (showApiFieldErrors(form.value, error)) return
    toast.add({ title: getApiErrorMessage(error), color: 'error' })
  } finally {
    isSaving.value = false
  }
}
</script>

<template>
  <USlideover
    v-model:open="isOpen"
    :title="title"
  >
    <template #body>
      <UForm
        :id="formId"
        ref="form"
        :schema="schema"
        :state="state"
        :validate-on="[]"
        method="post"
        @submit="onSubmit"
        @error="focusFirstError"
      >
        <slot />
      </UForm>
    </template>
    <template #footer>
      <UButton
        type="submit"
        :form="formId"
        size="lg"
        :label="submitLabel"
        :loading="isSaving"
        block
      />
    </template>
  </USlideover>
</template>
