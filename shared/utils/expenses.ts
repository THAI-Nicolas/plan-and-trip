// Partage égal d'un montant en centimes. La somme des parts est toujours égale au montant :
// le reste de la division va au payeur s'il participe, sinon au premier participant.
export function splitExpense<Id extends string>(amountCents: number, participantIds: Id[], payerId: Id) {
  if (participantIds.length === 0) throw new Error('Une dépense partagée a au moins un participant.')

  const share = Math.floor(amountCents / participantIds.length)
  const remainder = amountCents - share * participantIds.length
  const remainderId = participantIds.includes(payerId) ? payerId : participantIds[0]

  return participantIds.map(id => ({ id, shareCents: id === remainderId ? share + remainder : share }))
}

interface SharedExpense<Id extends string> {
  amountCents: number
  payerId: Id
  participantIds: Id[]
}

// Solde de chaque personne, payé moins dû. Positif : elle récupère de l'argent. Négatif : elle en doit.
export function computeBalances<Id extends string>(memberIds: Id[], expenses: SharedExpense<Id>[]) {
  const balances = new Map(memberIds.map(id => [id, 0]))
  const add = (id: Id, cents: number) => balances.set(id, (balances.get(id) ?? 0) + cents)

  for (const { amountCents, payerId, participantIds } of expenses) {
    add(payerId, amountCents)
    for (const { id, shareCents } of splitExpense(amountCents, participantIds, payerId)) add(id, -shareCents)
  }
  return [...balances].map(([id, balanceCents]) => ({ id, balanceCents }))
}

// Qui doit combien à qui, avec peu de versements : celui qui doit le plus paie d'abord celui qui récupère le plus
export function simplifyDebts<Id extends string>(balances: { id: Id, balanceCents: number }[]) {
  const byAmount = (a: { cents: number }, b: { cents: number }) => b.cents - a.cents
  const debtors = balances.filter(b => b.balanceCents < 0).map(b => ({ id: b.id, cents: -b.balanceCents })).sort(byAmount)
  const creditors = balances.filter(b => b.balanceCents > 0).map(b => ({ id: b.id, cents: b.balanceCents })).sort(byAmount)
  const debts: { fromId: Id, toId: Id, amountCents: number }[] = []

  for (const debtor of debtors) {
    for (const creditor of creditors) {
      const amountCents = Math.min(debtor.cents, creditor.cents)
      if (amountCents === 0) continue
      debts.push({ fromId: debtor.id, toId: creditor.id, amountCents })
      debtor.cents -= amountCents
      creditor.cents -= amountCents
    }
  }
  return debts
}
