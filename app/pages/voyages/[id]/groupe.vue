<script setup lang="ts">
import type { TabsItem } from '@nuxt/ui'

useHead({ title: 'Groupe du voyage' })

const { data: trip } = useTrip()
const isGroup = computed(() => !!trip.value && trip.value.members.length > 1)

const VIEWS: TabsItem[] = [
  { label: 'Messages', value: 'messages' },
  { label: 'Membres', value: 'members' }
]
const view = ref('messages')
</script>

<template>
  <GroupMembersPanel v-if="!isGroup" />
  <div
    v-else
    class="flex flex-col gap-6 lg:grid lg:grid-cols-[minmax(0,1fr)_24rem] lg:items-start lg:gap-10"
  >
    <UTabs
      v-model="view"
      :items="VIEWS"
      :content="false"
      color="neutral"
      class="lg:hidden"
    />
    <GroupMessagesPanel :class="view !== 'messages' && 'max-lg:hidden'" />
    <GroupMembersPanel :class="view !== 'members' && 'max-lg:hidden'" />
  </div>
</template>
