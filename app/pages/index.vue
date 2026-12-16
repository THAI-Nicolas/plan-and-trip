<script setup lang="ts">
definePageMeta({ layout: 'public' })

useSmoothScroll()
</script>

<template>
  <div>
    <LandingLoader />
    <LandingHero />
    <LandingStatement />
    <LandingFeatures />
    <LandingGallery />
    <LandingPricing />
    <LandingQuestions />
    <LandingClosing />
  </div>
</template>
