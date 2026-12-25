<script setup lang="ts">
import type { Activity } from '#shared/types/activity'
import type { Step } from '#shared/types/step'
import type { Transport } from '#shared/types/transport'
import { VueDraggable } from 'vue-draggable-plus'

const { steps = [], transports = [], activities = [], editable, reorder } = defineProps<{
  steps?: Step[]
  transports?: Transport[]
  activities?: Activity[]
  editable: boolean
  reorder: (steps: Step[]) => Promise<void>
}>()
defineEmits<{
  edit: [step: Step]
  delete: [step: Step]
  addActivity: [step: Step]
  editActivity: [activity: Activity]
  deleteActivity: [activity: Activity]
  addTransport: [fromStep: Step]
  editTransport: [transport: Transport]
  deleteTransport: [transport: Transport]
}>()

const ANIMATION_MS = 150

const toast = useToast()
const isReordering = ref(false)
const announcement = ref('')
const isMovable = computed(() => editable && steps.length > 1)

const animation = import.meta.client && matchMedia('(prefers-reduced-motion: no-preference)').matches ? ANIMATION_MS : 0

function getUnlinkedNextStep(index: number) {
  const next = steps[index + 1]
  const isLinked = transports.some(({ fromStepId, toStepId }) => fromStepId === steps[index]?.id && toStepId === next?.id)
  return isLinked ? undefined : next
}

async function saveOrder(reordered: Step[]) {
  isReordering.value = true
  try {
    await reorder(reordered)
  } catch (error) {
    toast.add({ title: getApiErrorMessage(error), color: 'error' })
  } finally {
    isReordering.value = false
  }
}

function moveStep(step: Step, newIndex: number) {
  const reordered = steps.filter(({ id }) => id !== step.id).toSpliced(newIndex, 0, step)
  announcement.value = `${step.placeName}, étape ${newIndex + 1} sur ${steps.length}`
  return saveOrder(reordered)
}
</script>

<template>
  <div>
    <!-- Sans forceFallback, chaque navigateur dessine l'élément déplacé à sa façon -->
    <VueDraggable
      v-if="steps.length"
      tag="ol"
      :model-value="steps"
      handle="[data-step-handle]"
      :disabled="!isMovable || isReordering"
      :animation="animation"
      ghost-class="opacity-30"
      fallback-class="bg-default"
      :force-fallback="true"
      @update:model-value="saveOrder"
    >
      <li
        v-for="(step, index) in steps"
        :key="step.id"
      >
        <ItineraryStep
          :step="step"
          :number="index + 1"
          :movable="isMovable"
          :warning="getStepOrderWarning(steps, index)"
        >
          <template #actions>
            <ItineraryStepMenu
              v-if="editable"
              :place-name="step.placeName"
              :can-move-up="!isReordering && index > 0"
              :can-move-down="!isReordering && index < steps.length - 1"
              @edit="$emit('edit', step)"
              @add-transport="$emit('addTransport', step)"
              @move-up="moveStep(step, index - 1)"
              @move-down="moveStep(step, index + 1)"
              @delete="$emit('delete', step)"
            />
          </template>
        </ItineraryStep>
        <ItineraryActivityList
          :activities="activities"
          :step="step"
          :editable="editable"
          @edit="$emit('editActivity', $event)"
          @delete="$emit('deleteActivity', $event)"
        />
        <ItineraryStepAdditions
          v-if="editable"
          :place-name="step.placeName"
          :next-place-name="getUnlinkedNextStep(index)?.placeName"
          @add-activity="$emit('addActivity', step)"
          @add-transport="$emit('addTransport', step)"
        />
        <ItineraryTransportList
          :transports="transports"
          :steps="steps"
          :index="index"
          :editable="editable"
          @edit="$emit('editTransport', $event)"
          @delete="$emit('deleteTransport', $event)"
        />
      </li>
    </VueDraggable>
    <ol v-else>
      <li
        v-for="index in 3"
        :key="index"
        aria-hidden="true"
        class="flex gap-4 py-3"
      >
        <USkeleton class="size-8 rounded-full" />
        <USkeleton class="h-14 flex-1" />
      </li>
    </ol>
    <p
      class="sr-only"
      aria-live="polite"
    >
      {{ announcement }}
    </p>
  </div>
</template>
