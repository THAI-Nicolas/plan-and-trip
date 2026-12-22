export interface DemoMember {
  name: string
  color: UserColor
}

// Les quatre amis des exemples de la OnePage
export const DEMO_MEMBERS = {
  lea: { name: 'Léa', color: 'blue' },
  karim: { name: 'Karim', color: 'yellow' },
  ines: { name: 'Inès', color: 'green' },
  tom: { name: 'Tom', color: 'pink' }
} satisfies Record<string, DemoMember>

// Voyage d'exemple des aperçus de la OnePage.
// position : place de l'étape sur app/assets/img/landing/map.svg
export const DEMO_TRIP = {
  name: 'L\'Italie en train',
  dates: '12 au 22 juin',
  members: ['Léa', 'Karim', 'Inès', 'Tom'],
  steps: [
    { place: 'Paris', dates: 'Départ le 12 juin', train: '7 h 10', position: { left: '21.8%', top: '20.5%' } },
    { place: 'Milan', dates: '12 au 15 juin', train: '3 h 05', position: { left: '70.6%', top: '65.2%' } },
    { place: 'Manarola', dates: '15 au 18 juin', train: '2 h 30', position: { left: '74.5%', top: '82.2%' } },
    { place: 'Florence', dates: '18 au 22 juin', train: null, position: { left: '85.4%', top: '86.4%' } }
  ]
}
