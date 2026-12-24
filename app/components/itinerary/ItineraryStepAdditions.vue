<script setup lang="ts">
// nextPlaceName : absent si aucune étape ne suit, ou si le trajet vers elle existe déjà
defineProps<{ placeName: string, nextPlaceName?: string }>()
const emit = defineEmits<{ addActivity: [], addTransport: [] }>()

const activityButton = useTemplateRef('activityButton')

// Ce bouton disparaît une fois le trajet créé. À la fermeture du panneau, le focus revient donc sur son voisin
function openTransport() {
  activityButton.value?.$el.focus()
  emit('addTransport')
}
</script>

<template>
  <div class="-mt-2 flex flex-wrap ps-7 pb-2">
    <UButton
      ref="activityButton"
      icon="i-lucide-plus"
      color="neutral"
      variant="ghost"
      label="Activité"
      :aria-label="`Ajouter une activité à ${placeName}`"
      class="text-muted"
      @click="$emit('addActivity')"
    />
    <UButton
      v-if="nextPlaceName"
      icon="i-lucide-plus"
      color="neutral"
      variant="ghost"
      :label="`Transport vers ${nextPlaceName}`"
      :aria-label="`Ajouter un transport vers ${nextPlaceName}`"
      class="max-w-full text-muted"
      @click="openTransport"
    />
  </div>
</template>
