<script setup lang="ts">
// viewer : personne connectée dans l'aperçu. Son solde est à sa couleur, les autres sont gris
const { viewer } = defineProps<{ viewer: DemoMemberId }>()

const TABS = ['Mes dépenses', 'Partagées', 'Équilibre']

const balances = computeBalances(DEMO_MEMBER_IDS, DEMO_EXPENSES.map(expense => ({ ...expense, participantIds: DEMO_MEMBER_IDS })))
const maxCents = Math.max(...balances.map(({ balanceCents }) => Math.abs(balanceCents)))

const rows = computed(() => balances
  .toSorted((a, b) => b.balanceCents - a.balanceCents)
  .map(({ id, balanceCents }) => ({
    id,
    member: DEMO_MEMBERS[id],
    name: id === viewer ? 'Toi' : DEMO_MEMBERS[id].displayName,
    balance: formatBalance(balanceCents),
    isPositive: balanceCents > 0,
    width: `${Math.abs(balanceCents) / maxCents * 50}%`
  })))

const viewerCents = computed(() => balances.find(({ id }) => id === viewer)!.balanceCents)
const debts = computed(() => simplifyDebts(balances).flatMap(({ fromId, toId, amountCents }) => {
  const amount = formatEuros(amountCents)
  if (toId === viewer) return `${DEMO_MEMBERS[fromId].displayName} te doit ${amount}`
  if (fromId === viewer) return `${amount} à ${DEMO_MEMBERS[toId].displayName}`
  return []
}))
</script>

<template>
  <div>
    <!-- Sur un petit écran, c'est le premier onglet qui se coupe, pas celui qui est ouvert -->
    <p class="my-4 flex justify-end overflow-hidden rounded-full bg-elevated p-1 text-xs sm:justify-between">
      <span
        v-for="(tab, i) in TABS"
        :key="tab"
        class="rounded-full px-2 py-2 whitespace-nowrap lg:px-3"
        :class="i === TABS.length - 1 ? 'bg-default font-semibold text-highlighted shadow-xs' : 'font-medium text-muted'"
      >{{ tab }}</span>
    </p>
    <p class="rounded-full bg-primary py-2.5 text-center font-semibold text-white">
      Ajouter une dépense
    </p>

    <div
      class="mt-4 flex h-56 flex-col justify-between rounded-lg p-5"
      :class="USER_COLOR_CLASSES[DEMO_MEMBERS[viewer].color]"
    >
      <p class="text-lg">
        {{ viewerCents > 0 ? 'Tu récupères' : 'Tu dois' }}
      </p>
      <p class="-ml-[0.04em] font-display text-7xl leading-none font-bold tracking-tighter">
        {{ formatEuros(Math.abs(viewerCents)) }}
      </p>
      <p class="font-medium">
        <span
          v-for="debt in debts"
          :key="debt"
          class="block"
        >{{ debt }}</span>
      </p>
    </div>

    <p class="mt-7 mb-2 font-display text-lg font-semibold text-highlighted">
      Soldes
    </p>
    <ul class="pb-6">
      <li
        v-for="row in rows"
        :key="row.id"
        class="flex items-center gap-2 font-medium text-highlighted"
      >
        <UiUserAvatar :user="row.member" />
        <span class="w-12 shrink-0">{{ row.name }}</span>
        <span class="relative h-12 flex-1">
          <span class="absolute inset-y-0 left-1/2 border-l border-primary" />
          <span
            class="absolute inset-y-2.5"
            :class="[
              row.isPositive ? 'left-1/2 rounded-r-md' : 'right-1/2 rounded-l-md',
              row.id === viewer ? USER_COLOR_CLASSES[row.member.color] : 'bg-ink-300'
            ]"
            :style="{ width: row.width }"
          />
        </span>
        <span class="w-14 shrink-0 text-right font-semibold whitespace-nowrap tabular-nums">{{ row.balance }}</span>
      </li>
    </ul>
  </div>
</template>
