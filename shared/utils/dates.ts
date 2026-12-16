interface TripDates {
  startsAt: string | null
  startTimezone: string | null
  endsAt: string | null
  endTimezone: string | null
}

function getDay(date: string, timeZone: string) {
  const parts = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone }).formatToParts(new Date(date))
  const get = (type: Intl.DateTimeFormatPartTypes) => parts.find(part => part.type === type)?.value ?? ''
  return { day: get('day') === '1' ? '1er' : get('day'), month: get('month'), year: get('year') }
}

// « Du 12 au 26 avril 2027 » : le mois et l'année ne sont répétés que s'ils changent.
// Chaque date est lue dans le fuseau horaire de son étape.
export function formatTripDates({ startsAt, startTimezone, endsAt, endTimezone }: TripDates) {
  if (!startsAt || !startTimezone || !endsAt || !endTimezone) return null

  const start = getDay(startsAt, startTimezone)
  const end = getDay(endsAt, endTimezone)
  const endText = `${end.day} ${end.month} ${end.year}`

  if (start.year !== end.year) return `Du ${start.day} ${start.month} ${start.year} au ${endText}`
  if (start.month !== end.month) return `Du ${start.day} ${start.month} au ${endText}`
  if (start.day !== end.day) return `Du ${start.day} au ${endText}`
  return `Le ${endText}`
}
