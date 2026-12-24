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
