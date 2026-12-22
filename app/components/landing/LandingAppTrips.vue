<template>
  <ul class="flex flex-col gap-6">
    <li
      v-for="trip in DEMO_TRIPS"
      :key="trip.name"
    >
      <TripCoverImage
        :cover="trip.cover"
        sizes="22rem"
        class="h-44 rounded-lg"
      />
      <div class="mt-3 flex items-start justify-between gap-3">
        <div class="min-w-0">
          <p class="font-display text-xl leading-tight font-bold tracking-tight text-highlighted">
            {{ trip.name }}
          </p>
          <p class="mt-1 text-muted">
            {{ trip.dates }}
          </p>
        </div>
        <UAvatarGroup class="shrink-0">
          <UiUserAvatar
            v-for="id in trip.memberIds"
            :key="id"
            :user="DEMO_MEMBERS[id]"
          />
        </UAvatarGroup>
      </div>
    </li>
  </ul>
</template>
