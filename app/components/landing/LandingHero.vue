<script setup lang="ts">
import type { UserIdentity } from '#shared/types/auth'

const { loggedIn } = useUserSession()

const { lea, karim, ines, tom } = DEMO_MEMBERS

const CHECKLIST = [
  { label: 'Tente', done: true },
  { label: 'Crème solaire', done: true },
  { label: 'Lampe frontale', done: false },
  { label: 'Cartes à jouer', done: false }
]

// Personne choisie sous la mosaïque. Aucune : tous les blocs restent visibles
const selected = ref<string>()
const isDimmed = (member: UserIdentity) => !!selected.value && selected.value !== member.displayName

const FILTER_CLASSES: Record<UserColor, string> = {
  blue: 'hover:bg-person-blue/85 active:bg-person-blue/85',
  yellow: 'hover:bg-person-yellow/85 active:bg-person-yellow/85',
  green: 'hover:bg-person-green/85 active:bg-person-green/85',
  pink: 'hover:bg-person-pink/85 active:bg-person-pink/85'
}
</script>

<template>
  <section>
    <!-- svh et non dvh : les blocs ne changent pas de taille quand la barre du navigateur mobile se replie.
         La hauteur laisse voir le choix de la personne sous la mosaïque -->
    <div class="grid grid-cols-2 lg:h-[calc(100svh-var(--ui-header-height)-4.75rem)] lg:max-h-240 lg:min-h-160 lg:grid-cols-12 lg:grid-rows-6">
      <div class="col-span-2 flex flex-col items-start justify-between gap-6 px-6 pt-4 pb-10 lg:col-span-7 lg:row-span-4 lg:px-10 lg:pt-6 lg:pb-8">
        <h1 class="-ml-[0.04em] text-hero">
          Planifie ton voyage, seul ou en groupe
        </h1>
        <div class="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-7">
          <p class="max-w-xs text-lg leading-snug lg:text-xl lg:leading-snug">
            Itinéraire, budget et dépenses partagées, avec ton groupe.
          </p>
          <div class="flex items-center gap-2">
            <UButton
              :to="loggedIn ? '/voyages' : '/inscription'"
              :label="loggedIn ? 'Mes voyages' : 'Créer un compte'"
              size="xl"
            />
            <!-- Sur mobile, l'en-tête n'a pas la place pour ce lien -->
            <UButton
              v-if="!loggedIn"
              to="/connexion"
              variant="ghost"
              label="Se connecter"
              class="sm:hidden"
            />
          </div>
        </div>
      </div>

      <LandingMosaicTile
        :member="lea"
        action="a écrit"
        :dimmed="isDimmed(lea)"
        class="col-span-2 min-h-64 sm:col-span-1 lg:col-span-5 lg:col-start-8 lg:row-span-3 lg:row-start-1 lg:min-h-0"
      >
        <p class="-ml-[0.04em] font-display text-[clamp(5rem,26vw,9rem)] sm:text-[16vw] leading-[0.82] font-bold tracking-tighter whitespace-nowrap lg:text-[clamp(6rem,12.2vw,12rem)] lg:short:text-[9.5vw]">
          6 h 15
        </p>
        <p class="text-lg leading-tight font-semibold lg:text-xl lg:leading-tight">
          Rendez-vous gare de Lyon
          <span class="mt-1 block text-base font-normal">Train pour Milan à 6 h 46</span>
        </p>
      </LandingMosaicTile>

      <LandingMosaicTile
        :member="karim"
        action="a payé"
        :dimmed="isDimmed(karim)"
        class="col-span-2 min-h-64 [animation-delay:80ms] sm:col-span-1 lg:col-span-3 lg:col-start-8 lg:row-span-3 lg:row-start-4 lg:min-h-0"
      >
        <p class="-ml-[0.04em] font-display text-[clamp(5rem,26vw,9rem)] sm:text-[16vw] leading-[0.82] font-bold tracking-tighter whitespace-nowrap lg:text-[clamp(4rem,8.4vw,8.5rem)]">
          112 €
        </p>
        <p class="text-lg leading-tight font-semibold lg:text-xl lg:leading-tight">
          Dîner à Gênes
          <span class="mt-1 block text-base font-normal">28 € chacun</span>
        </p>
      </LandingMosaicTile>

      <!-- Avant Tom : sur mobile, ce bloc vert ne doit pas toucher la section verte de l'itinéraire -->
      <LandingMosaicTile
        :member="ines"
        action="a payé"
        :dimmed="isDimmed(ines)"
        class="col-span-2 min-h-44 [animation-delay:160ms] lg:col-span-4 lg:col-start-1 lg:row-span-2 lg:row-start-5 lg:min-h-0 lg:pl-10"
      >
        <div class="flex items-end justify-between gap-4">
          <p class="text-lg leading-tight font-semibold lg:text-xl lg:leading-tight">
            Ferry pour Bastia
            <span class="mt-1 block text-base font-normal">35 € chacun</span>
          </p>
          <p class="font-display text-[clamp(3.5rem,16vw,6rem)] leading-[0.82] font-bold tracking-tighter whitespace-nowrap lg:text-[clamp(3.5rem,5.6vw,5.5rem)]">
            140 €
          </p>
        </div>
      </LandingMosaicTile>

      <LandingMosaicTile
        :member="tom"
        action="prépare"
        :dimmed="isDimmed(tom)"
        class="min-h-60 [animation-delay:240ms] lg:col-span-2 lg:col-start-11 lg:row-span-3 lg:row-start-4 lg:min-h-0"
      >
        <ul class="flex flex-col gap-3 leading-tight font-semibold">
          <li
            v-for="item in CHECKLIST"
            :key="item.label"
            class="flex items-center gap-2"
          >
            <UIcon
              :name="item.done ? 'i-lucide-circle-check' : 'i-lucide-circle'"
              class="size-5 shrink-0"
            />
            <span :class="item.done && 'line-through decoration-2'">{{ item.label }}</span>
          </li>
        </ul>
      </LandingMosaicTile>

      <LandingPhoto
        name="amis"
        alt="Quatre amis de dos sur un chemin de randonnée"
        sizes="(min-width: 64rem) 25vw, 50vw"
        class="bg-elevated transition-opacity duration-300 motion-safe:animate-reveal lg:col-span-3 lg:col-start-5 lg:row-span-2 lg:row-start-5 *:[img]:object-[60%_60%]"
        :class="selected && 'opacity-15'"
      />
    </div>

    <!-- Sur ordinateur seulement : ailleurs, les blocs ne tiennent pas tous à l'écran avec les boutons -->
    <div
      role="group"
      aria-labelledby="mosaique-choix"
      class="hidden h-19 items-center gap-3 px-10 lg:flex"
    >
      <span
        id="mosaique-choix"
        class="mr-2"
      >Voir les blocs de</span>
      <UButton
        label="Tout le groupe"
        color="neutral"
        variant="outline"
        :aria-pressed="!selected"
        class="aria-pressed:ring-2 aria-pressed:ring-primary"
        @click="selected = undefined"
      />
      <UButton
        v-for="member in DEMO_MEMBERS"
        :key="member.displayName"
        :label="member.displayName"
        :aria-pressed="selected === member.displayName"
        class="ring-primary ring-offset-2 ring-offset-white focus-visible:outline-offset-4 aria-pressed:ring-2"
        :class="[USER_COLOR_CLASSES[member.color], FILTER_CLASSES[member.color]]"
        @click="selected = member.displayName"
      />
    </div>
  </section>
</template>
