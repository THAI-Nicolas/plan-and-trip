<script setup lang="ts">
const { displayName, filename, save, remove } = defineProps<{
  displayName: string
  filename: string | null
  save: (photo: Blob) => Promise<void>
  remove: () => Promise<void>
}>()

const toast = useToast()
const isSaving = ref(false)
const chooseButton = useTemplateRef('chooseButton')

async function run(action: () => Promise<void>, successMessage: string) {
  isSaving.value = true
  try {
    await action()
    toast.add({ title: successMessage, color: 'success' })
  } catch (error) {
    toast.add({ title: getApiErrorMessage(error), color: 'error' })
  }
  isSaving.value = false
  // Le bouton utilisé a été désactivé ou a disparu : sans cela, le clavier repart du haut de la page
  await nextTick()
  chooseButton.value?.$el.focus({ preventScroll: true })
}

async function onChoose(file?: File | null) {
  if (!file) return
  const photo = await cropToSquare(file, AVATAR_SIZE).catch(() => null)

  if (!photo) {
    toast.add({ title: AVATAR_TYPE_MESSAGE, color: 'error' })
    return
  }
  await run(() => save(photo), 'Photo enregistrée.')
}
</script>

<template>
  <UiFormSection title="Photo de profil">
    <div class="flex items-center gap-4 sm:gap-6">
      <UAvatar
        :src="getAvatarUrl(filename)"
        :alt="displayName"
        size="3xl"
        class="size-20 text-3xl"
      />
      <UFileUpload
        v-slot="{ open }"
        :accept="AVATAR_ACCEPT"
        :dropzone="false"
        reset
        tabindex="-1"
        aria-label="Photo de profil"
        class="flex-row flex-wrap gap-2"
        @update:model-value="onChoose"
      >
        <UButton
          ref="chooseButton"
          color="neutral"
          variant="outline"
          size="lg"
          :label="filename ? 'Changer la photo' : 'Choisir une photo'"
          :loading="isSaving"
          @click="open()"
        />
        <UButton
          v-if="filename"
          color="neutral"
          variant="ghost"
          size="lg"
          label="Supprimer"
          aria-label="Supprimer la photo"
          :disabled="isSaving"
          @click="run(remove, 'Photo supprimée.')"
        />
      </UFileUpload>
    </div>
  </UiFormSection>
</template>
