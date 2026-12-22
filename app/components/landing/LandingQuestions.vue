<script setup lang="ts">
const questions = [
  {
    label: 'Faut-il un compte pour rejoindre un voyage\u00A0?',
    content: 'Oui. Ouvre le lien d\'invitation, puis crée ton compte ou connecte-toi.'
  },
  {
    label: 'Qui voit mes dépenses\u00A0?',
    content: 'Toi seul vois tes dépenses personnelles. Une dépense partagée est visible par son payeur et ses participants.'
  },
  {
    label: 'Combien de personnes peuvent rejoindre un voyage\u00A0?',
    content: `${PLAN_MEMBER_LIMITS.free} personnes avec le plan Gratuit, toi compris. Le plan Pro n'a pas de limite.`
  },
  {
    label: 'Un ami peut-il reprendre mon voyage pour lui\u00A0?',
    content: 'Oui, chaque membre peut copier le voyage. Sa copie ne change pas quand tu modifies le tien.'
  },
  {
    label: 'Que deviennent mes voyages si je quitte le plan Pro\u00A0?',
    content: 'Rien n\'est supprimé. Tu ne peux plus en créer au-delà des limites du plan Gratuit.'
  }
]
</script>

<template>
  <section
    id="questions"
    class="grid gap-8 px-6 py-20 lg:grid-cols-[1fr_1.5fr] lg:gap-16 lg:px-10 lg:py-28"
  >
    <h2 class="text-section">
      Questions fréquentes
    </h2>
    <!-- Les réponses restent dans la page, pour la recherche du navigateur et le référencement -->
    <UAccordion
      :items="questions"
      :unmount-on-hide="false"
      default-value="0"
      :ui="{
        root: 'border-y-2 border-primary',
        item: 'border-b-2 border-primary',
        trigger: 'py-5 text-lg font-semibold sm:text-xl',
        trailingIcon: 'size-6',
        body: 'max-w-2xl pb-6 text-base sm:text-lg'
      }"
    />
  </section>
</template>
