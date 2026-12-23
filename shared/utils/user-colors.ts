// Mêmes valeurs que la contrainte CHECK de la base
export const USER_COLORS = ['blue', 'yellow', 'green', 'pink'] as const

export type UserColor = typeof USER_COLORS[number]

export const USER_COLOR_LABELS: Record<UserColor, string> = {
  blue: 'Bleu',
  yellow: 'Jaune',
  green: 'Vert',
  pink: 'Rose'
}

// Couleur de départ, modifiable ensuite dans le profil
export function pickRandomColor() {
  return USER_COLORS[Math.floor(Math.random() * USER_COLORS.length)]!
}

// Couleurs dans un voyage. Membres du plus ancien au plus récent : à couleur égale, le plus ancien la garde
// et les suivants en reçoivent une libre. À partir de cinq membres, des couleurs se répètent.
export function assignTripColors<T extends { color: UserColor }>(members: T[]): T[] {
  const freeColors = USER_COLORS.filter(color => !members.some(member => member.color === color))

  return members.map((member, index) => {
    const isFirst = members.findIndex(other => other.color === member.color) === index
    return isFirst ? member : { ...member, color: freeColors.shift() ?? member.color }
  })
}
