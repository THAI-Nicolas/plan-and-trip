import type { UserIdentity } from '#shared/types/auth'

// Les quatre amis des exemples de la OnePage
export const DEMO_MEMBERS = {
  lea: { displayName: 'Léa', avatarFilename: null, color: 'blue' },
  karim: { displayName: 'Karim', avatarFilename: null, color: 'yellow' },
  ines: { displayName: 'Inès', avatarFilename: null, color: 'green' },
  tom: { displayName: 'Tom', avatarFilename: null, color: 'pink' }
} satisfies Record<string, UserIdentity>

export type DemoMemberId = keyof typeof DEMO_MEMBERS

export const DEMO_MEMBER_IDS = Object.keys(DEMO_MEMBERS) as DemoMemberId[]

// Dépenses partagées entre les quatre amis. Les soldes affichés sont calculés à partir d'elles.
export const DEMO_DINNER = { label: 'Dîner à Gênes', amountCents: 11200, payerId: 'karim' as DemoMemberId }
export const DEMO_EXPENSES: typeof DEMO_DINNER[] = [
  { label: 'Train pour Milan', amountCents: 22400, payerId: 'lea' },
  { label: 'Hébergement à Milan', amountCents: 16000, payerId: 'karim' },
  DEMO_DINNER,
  { label: 'Ferry pour Bastia', amountCents: 14000, payerId: 'ines' },
  { label: 'Courses à Bastia', amountCents: 11600, payerId: 'tom' }
]

interface DemoStep {
  place: string
  dates: string
  nights?: number
  activities?: { time: string, label: string }[]
  // Trajet vers l'étape suivante
  transport?: { icon: string, label: string, duration: string, time: string }
  // Place sur app/assets/img/landing/map.svg, dessinée sur 2000 par 1200
  position: { x: number, y: number }
}

// Voyage des aperçus de la OnePage
export const DEMO_TRIP: { name: string, dates: string, steps: DemoStep[] } = {
  name: 'Jusqu\'en Corse',
  dates: '12 au 22 juin',
  steps: [
    {
      place: 'Paris',
      dates: 'Départ le 12 juin',
      transport: { icon: 'i-lucide-train-front', label: 'Train', duration: '7 h 10', time: '06:46' },
      position: { x: 718, y: 364 }
    },
    {
      place: 'Milan',
      dates: '12 au 15 juin',
      nights: 3,
      activities: [{ time: '10:00', label: 'Toits du Duomo' }, { time: '19:00', label: 'Apéro aux Navigli' }],
      transport: { icon: 'i-lucide-train-front', label: 'Train', duration: '1 h 35', time: '09:10' },
      position: { x: 1206, y: 722 }
    },
    {
      place: 'Gênes',
      dates: '15 au 18 juin',
      nights: 3,
      transport: { icon: 'i-lucide-ship', label: 'Ferry', duration: '6 h', time: '08:00' },
      position: { x: 1187, y: 829 }
    },
    {
      place: 'Bastia',
      dates: '18 au 22 juin',
      nights: 4,
      position: { x: 1224, y: 993 }
    }
  ]
}

// Étape ouverte dans les aperçus
export const DEMO_OPEN_STEP = 1

// Voyages de Léa, sur l'écran « Mes voyages »
export const DEMO_TRIPS: { name: string, dates: string, cover: TripCover, memberIds: DemoMemberId[] }[] = [
  { name: DEMO_TRIP.name, dates: DEMO_TRIP.dates, cover: 'default', memberIds: DEMO_MEMBER_IDS },
  { name: 'Kyoto en automne', dates: '3 au 17 novembre', cover: 'kyoto', memberIds: ['lea', 'ines'] }
]
