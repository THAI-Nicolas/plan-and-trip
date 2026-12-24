interface TripDates {
  startsAt: string | null
  startTimezone: string | null
  endsAt: string | null
  endTimezone: string | null
}

interface TransportTimes {
  departureAt: string | null
  arrivalAt: string | null
  toStepId: string | null
}

interface ActivityTimes {
  startsAt: string | null
  endsAt: string | null
}

interface StepDates {
  arrivalAt: string | null
  departureAt: string | null
  timezone: string
}

interface StepTimes extends StepDates {
  hasArrivalTime: boolean
  hasDepartureTime: boolean
}

const MINUTE = 60 * 1000
const HOUR = 60 * MINUTE
const DAY = 24 * HOUR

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

export const getLocalDay = (date: string, timeZone: string) => toLocalDateTime(date, timeZone).slice(0, 10)

export const hasTime = (localDate: string) => localDate.includes('T')

// Une étape sans heure occupe tout son jour d'arrivée et tout son jour de départ
export const toStepStart = (localDate: string) => hasTime(localDate) ? localDate : `${localDate}T00:00`
export const toStepEnd = (localDate: string) => hasTime(localDate) ? localDate : `${localDate}T23:59`

function getMoment(date: string, timeZone: string) {
  const { day, month } = getDay(date, timeZone)
  return { day: `${day} ${month}`, time: toLocalDateTime(date, timeZone).slice(11) }
}

type Moment = ReturnType<typeof getMoment>

function formatPeriod(start: Moment, end: Moment) {
  return start.day === end.day
    ? `Le ${start.day} de ${start.time} à ${end.time}`
    : `Du ${start.day} à ${start.time} au ${end.day} à ${end.time}`
}

// Chaque heure est celle du lieu où elle a lieu
export function formatTransportTimes({ departureAt, arrivalAt, toStepId }: TransportTimes, departureTimezone: string, arrivalTimezone: string) {
  const departure = departureAt ? getMoment(departureAt, departureTimezone) : null
  const arrival = arrivalAt ? getMoment(arrivalAt, arrivalTimezone) : null

  if (departure && arrival) return formatPeriod(departure, arrival)
  if (departure) return `${toStepId ? 'Départ' : 'Début'} le ${departure.day} à ${departure.time}`
  if (arrival) return `${toStepId ? 'Arrivée' : 'Fin'} le ${arrival.day} à ${arrival.time}`
  return null
}

export function formatActivityTimes({ startsAt, endsAt }: ActivityTimes, timezone: string) {
  const start = startsAt ? getMoment(startsAt, timezone) : null
  const end = endsAt ? getMoment(endsAt, timezone) : null

  if (start && end) return formatPeriod(start, end)
  if (start) return `Le ${start.day} à ${start.time}`
  if (end) return `Fin le ${end.day} à ${end.time}`
  return null
}

// « 2027-04-12 » n'a pas de fuseau : lue en UTC, elle ne change pas de jour
export function formatDay(day: string) {
  const { day: number, month, year } = getDay(day, 'UTC')
  return `${number} ${month} ${year}`
}

// L'heure est précisée : une visite le matin d'une arrivée à 14 h est au bon jour, mais trop tôt
export function getActivityDatesWarning({ startsAt, endsAt }: ActivityTimes, { arrivalAt, departureAt, hasArrivalTime, hasDepartureTime, timezone }: StepTimes) {
  const start = startsAt ?? endsAt
  const end = endsAt ?? startsAt
  if (!start || !end) return null

  if (arrivalAt && Date.parse(start) < Date.parse(arrivalAt)) {
    const { day, time } = getMoment(arrivalAt, timezone)
    return `Cette activité commence avant l'arrivée du ${day}${hasArrivalTime ? ` à ${time}` : ''}.`
  }
  if (departureAt && Date.parse(end) > Date.parse(departureAt)) {
    const { day, time } = getMoment(departureAt, timezone)
    return `Cette activité finit après le départ du ${day}${hasDepartureTime ? ` à ${time}` : ''}.`
  }
  return null
}

// « 1 h 35 », ou « 2 j 4 h » à partir d'un jour
export function formatDuration(start: string, end: string) {
  const minutes = Math.round((Date.parse(end) - Date.parse(start)) / MINUTE)
  const hours = Math.floor(minutes / 60)
  const days = Math.floor(hours / 24)

  if (days) return [`${days}\u00A0j`, hours % 24 && `${hours % 24}\u00A0h`].filter(Boolean).join('\u00A0')
  if (!hours) return `${minutes}\u00A0min`
  return [`${hours}\u00A0h`, minutes % 60 && String(minutes % 60).padStart(2, '0')].filter(Boolean).join('\u00A0')
}

export const formatNights = (count: number) => `${count} ${count > 1 ? 'nuits' : 'nuit'}`

export function countNights({ arrivalAt, departureAt, timezone }: StepDates) {
  if (!arrivalAt || !departureAt) return 0
  const getTime = (date: string) => Date.parse(getLocalDay(date, timezone))
  return (getTime(departureAt) - getTime(arrivalAt)) / DAY
}

// « dans 7 jours », puis « dans 5 heures » le dernier jour
export function formatTimeLeft(date: string, now = Date.now()) {
  const format = new Intl.RelativeTimeFormat('fr')
  const timeLeft = Date.parse(date) - now
  return timeLeft > DAY
    ? format.format(Math.ceil(timeLeft / DAY), 'day')
    : format.format(Math.max(1, Math.ceil(timeLeft / HOUR)), 'hour')
}

// « Aujourd'hui », « Hier », « 12 avril », puis « 12 avril 2026 » si l'année a changé
export function formatRecentDay(date: string, timeZone: string, now = Date.now()) {
  const day = getDay(date, timeZone)
  const isSameDay = (time: number) => {
    const other = getDay(new Date(time).toISOString(), timeZone)
    return day.day === other.day && day.month === other.month && day.year === other.year
  }

  if (isSameDay(now)) return 'Aujourd\'hui'
  if (isSameDay(now - DAY)) return 'Hier'
  const { year } = getDay(new Date(now).toISOString(), timeZone)
  return `${day.day} ${day.month}${day.year === year ? '' : ` ${day.year}`}`
}
