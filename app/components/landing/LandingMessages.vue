<script setup lang="ts">
const { lea, karim, ines, tom } = DEMO_MEMBERS

// La discussion est vue par Léa : ses messages sont à droite, à sa couleur
const MESSAGES = [
  { author: karim, text: 'Je réserve la table à Gênes\u00A0?' },
  { author: ines, text: 'Oui, pour quatre. Le ferry part le lendemain à 8\u00A0h.' },
  { author: tom, text: 'Je ne mange pas de poisson' },
  { author: lea, text: 'C\'est noté dans les activités' }
]

const root = useTemplateRef<HTMLElement>('root')

// Les messages arrivent l'un après l'autre
useGsap(root, (gsap) => {
  gsap.from('[data-message]', {
    opacity: 0,
    y: '1.5rem',
    duration: 0.5,
    stagger: 0.25,
    ease: 'power3.out',
    scrollTrigger: { trigger: '[data-messages]', start: 'top 80%', once: true }
  })
})
</script>

<template>
  <div
    ref="root"
    class="bg-elevated px-6 py-18 lg:px-10 lg:py-26"
  >
    <h2 class="text-section lg:text-[clamp(2.75rem,4.4vw,4.25rem)]">
      Discute avec ton groupe
    </h2>
    <p class="mt-4 max-w-md text-lg text-balance leading-snug lg:text-xl lg:leading-snug">
      Invite tes amis avec un lien. Tous les membres lisent le même fil.
    </p>
    <ul
      data-messages
      aria-label="Discussion d'exemple"
      class="mt-10 flex flex-col gap-3 text-lg leading-snug"
    >
      <li
        v-for="message in MESSAGES"
        :key="message.text"
        data-message
        class="flex max-w-[88%] items-end gap-2"
        :class="message.author === lea && 'self-end'"
      >
        <UiUserAvatar
          v-if="message.author !== lea"
          :user="message.author"
          class="mb-1"
        />
        <div
          class="min-w-0 rounded-2xl px-4 py-3"
          :class="message.author === lea ? [USER_COLOR_CLASSES[lea.color], 'rounded-br-sm'] : 'rounded-bl-sm bg-default text-highlighted'"
        >
          <p
            v-if="message.author !== lea"
            class="text-sm font-semibold"
          >
            {{ message.author.displayName }}
          </p>
          <p>{{ message.text }}</p>
        </div>
      </li>
    </ul>
  </div>
</template>
