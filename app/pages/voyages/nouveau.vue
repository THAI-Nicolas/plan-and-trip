<script setup lang="ts">
useHead({ title: 'Créer un voyage' })

const { tripLimit, isLimitReached, createTrip } = useTrips()
</script>

<template>
  <div class="grid gap-16 lg:grid-cols-2">
    <div class="flex flex-col items-start gap-6">
      <div class="flex flex-col items-start gap-3">
        <UiBackLink
          to="/voyages"
          label="Mes voyages"
        />
        <h1>Créer un voyage</h1>
      </div>
      <UAlert
        v-if="isLimitReached"
        color="neutral"
        variant="subtle"
        :title="`Tu as déjà créé ${tripLimit} voyages. Passe au plan Pro pour en créer d'autres.`"
      />
      <TripCreateForm
        v-else
        :save="createTrip"
        class="w-full"
      />
    </div>
    <TripDraftPreview
      v-if="!isLimitReached"
      class="sticky top-[calc(var(--ui-header-height)+2rem)] h-[calc(100dvh-var(--ui-header-height)-4rem)] max-h-200 max-lg:hidden"
    />
  </div>
</template>
