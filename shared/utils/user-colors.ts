// Mêmes valeurs que la contrainte CHECK de la base
export const USER_COLORS = ['blue', 'yellow', 'green', 'pink'] as const

export type UserColor = typeof USER_COLORS[number]
