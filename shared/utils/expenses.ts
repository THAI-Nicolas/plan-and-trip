// Partage égal d'un montant en centimes. La somme des parts est toujours égale au montant :
// le reste de la division va au payeur s'il participe, sinon au premier participant.
export function splitExpense<Id extends string>(amountCents: number, participantIds: Id[], payerId: Id) {
  if (participantIds.length === 0) throw new Error('Une dépense partagée a au moins un participant.')

  const share = Math.floor(amountCents / participantIds.length)
  const remainder = amountCents - share * participantIds.length
  const remainderId = participantIds.includes(payerId) ? payerId : participantIds[0]

  return participantIds.map(id => ({ id, shareCents: id === remainderId ? share + remainder : share }))
}
