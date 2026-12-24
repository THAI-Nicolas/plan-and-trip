<template>
  <div class="overflow-hidden rounded-t-4xl border-6 border-b-0 border-primary bg-default px-5 pt-5 text-default">
    <slot name="header">
      <LandingAppHeader
        compact
        class="-mx-5 border-b border-default px-5 pb-4"
      />
    </slot>
    <slot />
  </div>
</template>
