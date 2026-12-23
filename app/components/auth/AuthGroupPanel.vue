<script setup lang="ts">
const { lea, karim, tom } = DEMO_MEMBERS
</script>

<template>
  <!-- Sur mobile, seulement deux blocs côte à côte au-dessus du formulaire -->
  <section
    aria-label="Exemple de voyage en groupe"
    class="grid grid-cols-2 lg:h-full lg:grid-rows-6"
  >
    <UiPersonTile
      :member="lea"
      action="a ajouté une étape"
      class="lg:col-span-2 lg:row-span-3 lg:p-10"
    >
      <div class="flex flex-col gap-3 lg:gap-6">
        <p class="-ml-[0.04em] font-display text-[clamp(2.25rem,12vw,5.5rem)] leading-[0.82] font-bold tracking-tighter whitespace-nowrap lg:text-[min(14vw,30dvh)]">
          Bastia
        </p>
        <p class="leading-tight font-semibold lg:text-xl lg:leading-tight">
          18 au 22 juin
          <span class="mt-1 hidden text-base font-normal lg:block">4 nuits</span>
        </p>
      </div>
    </UiPersonTile>

    <UiPersonTile
      :member="karim"
      action="a payé"
      class="[animation-delay:80ms] lg:row-span-3 lg:px-10 lg:py-8"
    >
      <div class="flex flex-col gap-3 lg:gap-5">
        <p class="-ml-[0.04em] font-display text-[clamp(2.25rem,12vw,5.5rem)] leading-[0.82] font-bold tracking-tighter whitespace-nowrap lg:text-[min(8vw,16dvh)]">
          112 €
        </p>
        <p class="leading-tight font-semibold lg:text-xl lg:leading-tight">
          Dîner à Gênes
          <span class="mt-1 hidden text-base font-normal lg:block">28 € chacun</span>
        </p>
      </div>
    </UiPersonTile>

    <UiPhoto
      name="amis"
      sizes="25vw"
      media="(min-width: 64rem)"
      class="bg-elevated max-lg:hidden motion-safe:animate-reveal lg:row-span-2 *:[img]:object-[85%_60%]"
    />

    <UiPersonTile
      :member="tom"
      action="a coché « Tente »"
      class="justify-center [animation-delay:160ms] max-lg:hidden"
    />
  </section>
</template>
