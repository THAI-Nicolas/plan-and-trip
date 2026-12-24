// Mêmes valeurs que les contraintes CHECK de la base
export const TRANSPORT_MODES = ['plane', 'train', 'bus', 'ferry', 'taxi', 'car', 'other'] as const

export type TransportMode = typeof TRANSPORT_MODES[number]

export const TRANSPORT_LABELS: Record<TransportMode, string> = {
  plane: 'Avion',
  train: 'Train',
  bus: 'Bus',
  ferry: 'Ferry',
  taxi: 'Taxi',
  car: 'Voiture',
  other: 'Autre transport'
}

// « Train, Milan vers Gênes » : « vers » évite d'accorder « de » et « à » avec le nom du lieu
export function getTransportName({ type, from, to }: { type: TransportMode, from: string, to?: string | null }) {
  return to ? `${TRANSPORT_LABELS[type]}, ${from} vers ${to}` : `${TRANSPORT_LABELS[type]}, ${from}`
}
