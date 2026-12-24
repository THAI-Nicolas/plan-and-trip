<script setup lang="ts">
const createInvitation = useCreateInvitation()

const isInviting = ref(false)
</script>

<template>
  <div>
    <UButton
      size="lg"
      color="neutral"
      variant="outline"
      label="Inviter quelqu'un"
      @click="isInviting = true"
    />
    <GroupInviteSlideover
      v-model:open="isInviting"
      :create="createInvitation"
    />
  </div>
</template>
