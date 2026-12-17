const euros = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', trailingZeroDisplay: 'stripIfInteger' })

// 4990 devient « 49,90 € », 0 devient « 0 € »
export function formatEuros(cents: number) {
  return euros.format(cents / 100)
}
