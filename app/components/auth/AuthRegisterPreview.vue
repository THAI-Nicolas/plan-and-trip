<script setup lang="ts">
import type { RadioGroupItem } from '@nuxt/ui'

const DEFAULT_NAME = 'Toi'
// Largeur de « Toi » en Funnel Display, pour une taille de texte de 1
const DEFAULT_WIDTH = 1.23
const LETTER_SPACING = -0.05

const { displayName, color } = useRegisterPreview()

const firstName = computed(() => displayName.value.trim().split(/\s+/)[0] || DEFAULT_NAME)
const initial = computed(() => [...firstName.value][0]?.toUpperCase())
const nameWidth = ref(DEFAULT_WIDTH)

const colors = USER_COLORS.map(value => ({ value, label: USER_COLOR_LABELS[value] })) satisfies RadioGroupItem[]

// Le prénom garde la même hauteur de ligne et rétrécit s'il est long : le formulaire ne bouge pas pendant la saisie
function measureName() {
  const context = document.createElement('canvas').getContext('2d')
  if (!context) return
  context.font = '700 100px "Funnel Display"'
  const spacing = LETTER_SPACING * [...firstName.value].length
  nameWidth.value = Math.max(1, context.measureText(firstName.value).width / 100 + spacing)
}

onMounted(() => watch(firstName, measureName))
</script>

<template>
  <section
    aria-label="Aperçu de ton compte"
    class="flex flex-col justify-between gap-3 overflow-hidden px-6 py-4 transition-colors duration-300 motion-reduce:transition-none lg:p-10"
    :class="USER_COLOR_CLASSES[color]"
  >
    <p class="flex items-center gap-2 font-semibold">
      <UAvatar
        :text="initial"
        size="sm"
        aria-hidden="true"
        class="bg-white"
        :ui="{ fallback: 'font-bold text-highlighted' }"
      />
      Toi, dans tes voyages
    </p>

    <div
      aria-hidden="true"
      class="@container flex h-20 items-center lg:h-auto"
    >
      <p
        class="-ml-[0.04em] font-display text-[min(calc(96cqw/var(--name-width)),5.5rem)] leading-none font-bold tracking-tighter whitespace-nowrap lg:text-[min(calc(96cqw/var(--name-width)),48dvh,28rem)]"
        :style="{ '--name-width': nameWidth }"
      >
        {{ firstName }}
      </p>
    </div>

    <div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
      <div class="leading-tight">
        <p
          id="register-color"
          class="font-semibold lg:text-lg"
        >
          Ta couleur
        </p>
        <p class="mt-1 hidden lg:block">
          Tes amis te reconnaîtront grâce à elle.
        </p>
      </div>
      <URadioGroup
        v-model="color"
        aria-labelledby="register-color"
        :items="colors"
        variant="card"
        indicator="hidden"
        orientation="horizontal"
        :ui="{
          fieldset: 'flex-nowrap gap-2.5',
          item: 'size-11 cursor-pointer rounded-full border-2 border-white p-0 outline-current has-data-[state=checked]:border-white has-data-[state=checked]:outline-3 has-data-[state=checked]:outline-offset-2 has-focus-visible:outline-5 has-focus-visible:outline-offset-2',
          wrapper: 'size-full',
          label: 'size-full'
        }"
      >
        <template #label="{ item }">
          <span
            class="block size-full rounded-full"
            :class="USER_COLOR_CLASSES[item.value]"
          >
            <span class="sr-only">{{ item.label }}</span>
          </span>
        </template>
      </URadioGroup>
    </div>
  </section>
</template>
