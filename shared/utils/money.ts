const euros = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', trailingZeroDisplay: 'stripIfInteger' })

// 4990 devient « 49,90 € », 0 devient « 0 € »
export function formatEuros(cents: number) {
  return euros.format(cents / 100)
}

// Pour un solde : « +36 € », « −48 € » ou « 0 € »
export function formatBalance(cents: number) {
  const sign = cents > 0 ? '+' : cents < 0 ? '−' : ''
  return sign + formatEuros(Math.abs(cents))
}

const plainEuros = new Intl.NumberFormat('fr-FR', { minimumFractionDigits: 2, trailingZeroDisplay: 'stripIfInteger', useGrouping: false })

// Pour un champ de saisie : 4990 devient « 49,90 »
export function toEurosInput(cents: number) {
  return plainEuros.format(cents / 100)
}

// « 1 250,5 », « 1250.50 » et « 1250,50 € » donnent 125050. Calcul en entiers, sans arrondi
export function parseEuros(text: string) {
  const match = /^(\d+)(?:[.,](\d{1,2}))?$/.exec(text.replace(/[\s€]/g, ''))
  if (!match) return undefined

  const [, euros = '', cents = ''] = match
  return Number(euros) * 100 + Number(cents.padEnd(2, '0'))
}

export const sumExpenses = (expenses: { amountCents: number }[]) => expenses.reduce((total, { amountCents }) => total + amountCents, 0)
