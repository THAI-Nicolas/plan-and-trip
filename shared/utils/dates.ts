interface TripDates {
  startsAt: string | null
  startTimezone: string | null
  endsAt: string | null
  endTimezone: string | null
}

interface StepDates {
  arrivalAt: string | null
  departureAt: string | null
  timezone: string
}

const DAY = 24 * 60 * 60 * 1000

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

// L'année est déjà dans les dates du voyage, affichées en haut de la page
export function formatStepDates({ arrivalAt, departureAt, timezone }: StepDates) {
  const arrival = arrivalAt ? getDay(arrivalAt, timezone) : null
  const departure = departureAt ? getDay(departureAt, timezone) : null

  if (!arrival && !departure) return null
  if (!departure) return `Arrivée le ${arrival!.day} ${arrival!.month}`

  const departureText = `${departure.day} ${departure.month}`
  if (!arrival) return `Départ le ${departureText}`
  if (arrival.month !== departure.month || arrival.year !== departure.year) return `Du ${arrival.day} ${arrival.month} au ${departureText}`
  if (arrival.day !== departure.day) return `Du ${arrival.day} au ${departureText}`
  return `Le ${departureText}`
}

// « 2027-04-12T14:00 », le format des champs de saisie
export function toLocalDateTime(date: string, timeZone: string) {
  // « sv-SE » écrit la date sous la forme 2027-04-12 14:00
  const format = new Intl.DateTimeFormat('sv-SE', { dateStyle: 'short', timeStyle: 'short', timeZone })
  return format.format(new Date(date)).replace(' ', 'T')
}

export function countNights({ arrivalAt, departureAt, timezone }: StepDates) {
  if (!arrivalAt || !departureAt) return 0
  const getTime = (date: string) => Date.parse(toLocalDateTime(date, timezone).slice(0, 10))
  return (getTime(departureAt) - getTime(arrivalAt)) / DAY
}
