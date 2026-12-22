// Mêmes valeurs que la contrainte CHECK de la base
export const USER_COLORS = ['blue', 'yellow', 'green', 'pink'] as const

export type UserColor = typeof USER_COLORS[number]

export const USER_COLOR_LABELS: Record<UserColor, string> = {
  blue: 'Bleu',
  yellow: 'Jaune',
  green: 'Vert',
  pink: 'Rose'
}
