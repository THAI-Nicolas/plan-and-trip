<script setup lang="ts">
const { contactEmail } = useRuntimeConfig().public
</script>

<template>
  <a
    :href="`mailto:${contactEmail}`"
    class="break-words"
  >{{ contactEmail }}</a>
</template>
