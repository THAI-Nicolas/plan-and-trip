// « lauterbrunnen » garde son nom en base, sa photo montre maintenant Zermatt.
// « default » est la couverture donnée par la base quand rien n'est choisi
export const TRIP_COVERS = ['default', 'kyoto', 'chefchaouen', 'lauterbrunnen'] as const

export type TripCover = typeof TRIP_COVERS[number]

export const TRIP_COVER_LABELS: Record<TripCover, string> = {
  default: 'Manarola, Italie',
  kyoto: 'Kyoto, Japon',
  chefchaouen: 'Chefchaouen, Maroc',
  lauterbrunnen: 'Zermatt, Suisse'
}
