<script setup lang="ts">
defineProps<{ items: { label: string, value: string, to?: string }[] }>()
</script>

<template>
  <dl class="grid gap-x-6 gap-y-3 sm:grid-cols-[12rem_1fr]">
    <div
      v-for="item in items"
      :key="item.label"
      class="sm:col-span-2 sm:grid sm:grid-cols-subgrid"
    >
      <dt class="text-muted">
        {{ item.label }}
      </dt>
      <dd class="wrap-anywhere">
        <a
          v-if="item.to"
          :href="item.to"
        >{{ item.value }}</a>
        <template v-else>
          {{ item.value }}
        </template>
      </dd>
    </div>
  </dl>
</template>
