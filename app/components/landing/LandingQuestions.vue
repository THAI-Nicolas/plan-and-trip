<script setup lang="ts">
const questions = [
  {
    label: 'Faut-il un compte pour rejoindre un voyage ?',
    content: 'Oui. Ouvre le lien d\'invitation, puis crée ton compte ou connecte-toi.'
  },
  {
    label: 'Qui voit mes dépenses ?',
    content: 'Toi seul vois tes dépenses personnelles. Une dépense partagée est visible par son payeur et ses participants.'
  },
  {
    label: 'Combien de personnes peuvent rejoindre un voyage ?',
    content: `${PLAN_MEMBER_LIMITS.free} personnes avec le plan Gratuit, toi compris. Le plan Pro n'a pas de limite.`
  },
  {
    label: 'Un ami peut-il reprendre mon voyage pour lui ?',
    content: 'Oui, chaque membre peut copier le voyage. Sa copie ne change pas quand tu modifies le tien.'
  },
  {
    label: 'Que deviennent mes voyages si je quitte le plan Pro ?',
    content: 'Rien n\'est supprimé. Tu ne peux plus en créer au-delà des limites du plan Gratuit.'
  }
]
</script>

<template>
  <section id="questions">
    <UContainer class="grid gap-8 px-6 pb-24 sm:pb-32 lg:grid-cols-12 lg:gap-12">
      <h2 class="text-3xl text-balance sm:text-5xl lg:col-span-5">
        Questions fréquentes
      </h2>
      <!-- Les réponses restent dans la page, pour la recherche du navigateur et le référencement -->
      <UAccordion
        :items="questions"
        :unmount-on-hide="false"
        :ui="{
          trigger: 'py-5 text-base font-semibold sm:text-lg',
          body: 'pb-5 text-base sm:text-lg'
        }"
        class="lg:col-span-7"
      />
    </UContainer>
  </section>
</template>
