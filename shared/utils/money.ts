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
