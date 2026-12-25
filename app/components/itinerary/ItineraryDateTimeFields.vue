<script setup lang="ts">
const { optionalTime } = defineProps<{ name: string, label: string, timeLabel: string, optionalTime?: boolean }>()

// « 2027-04-12T14:00 ». Il manque un côté du T tant que la saisie est incomplète, et le schéma la refuse
const dateTime = defineModel<string | null>({ required: true })

function join(date: string, time: string) {
  if (date && !time && optionalTime) return date
  return date || time ? `${date}T${time}` : null
}

const date = computed({
  get: () => dateTime.value?.split('T')[0] ?? '',
  set: (value) => { dateTime.value = join(value, time.value) }
})
const time = computed({
  get: () => dateTime.value?.split('T')[1] ?? '',
  set: (value) => { dateTime.value = join(date.value, value) }
})
</script>

<template>
  <div class="grid grid-cols-[3fr_2fr] gap-3">
    <UFormField
      :name="name"
      :label="label"
      hint="Facultatif"
      size="lg"
    >
      <UInput
        v-model="date"
        type="date"
        class="w-full"
      />
    </UFormField>
    <UFormField
      :label="optionalTime ? 'Heure' : 'Heure sur place'"
      :hint="optionalTime ? 'Facultatif' : undefined"
      size="lg"
    >
      <UInput
        v-model="time"
        type="time"
        :aria-label="timeLabel"
        class="w-full"
      />
    </UFormField>
  </div>
</template>
