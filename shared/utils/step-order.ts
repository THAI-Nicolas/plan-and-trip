import type { Step } from '../types/step'
import { getLocalDay } from './dates'

type DatedStep = Pick<Step, 'placeName' | 'arrivalAt' | 'departureAt' | 'hasArrivalTime' | 'hasDepartureTime' | 'timezone'>

const getStart = ({ arrivalAt, departureAt, hasArrivalTime, hasDepartureTime }: DatedStep) => arrivalAt
  ? { date: arrivalAt, hasTime: hasArrivalTime }
  : { date: departureAt, hasTime: hasDepartureTime }

const getEnd = ({ arrivalAt, departureAt, hasArrivalTime, hasDepartureTime }: DatedStep) => departureAt
  ? { date: departureAt, hasTime: hasDepartureTime }
  : { date: arrivalAt, hasTime: hasArrivalTime }

// Les étapes sans date sont ignorées : chaque étape est comparée à la dernière étape datée avant elle
export function getStepOrderWarning(steps: DatedStep[], index: number) {
  const step = steps[index]
  const previousIndex = steps.findLastIndex(({ arrivalAt, departureAt }, i) => i < index && (arrivalAt || departureAt))
  const previousStep = steps[previousIndex]
  if (!step || !previousStep) return null

  const start = getStart(step)
  const previousEnd = getEnd(previousStep)
  if (!start.date || !previousEnd.date) return null

  // Sans les deux heures, partir et arriver le même jour est normal : seuls les jours sont comparés
  const isInOrder = start.hasTime && previousEnd.hasTime
    ? Date.parse(start.date) >= Date.parse(previousEnd.date)
    : getLocalDay(start.date, step.timezone) >= getLocalDay(previousEnd.date, previousStep.timezone)

  return isInOrder ? null : `Cette étape commence avant la fin de l'étape ${previousIndex + 1}, ${previousStep.placeName}.`
}
