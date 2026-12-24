import type { Step } from '../types/step'

type DatedStep = Pick<Step, 'placeName' | 'arrivalAt' | 'departureAt'>

// Les étapes sans date sont ignorées : chaque étape est comparée à la dernière étape datée avant elle
export function getStepOrderWarning(steps: DatedStep[], index: number) {
  const step = steps[index]
  const start = step?.arrivalAt ?? step?.departureAt
  const previousIndex = steps.findLastIndex(({ arrivalAt, departureAt }, i) => i < index && (arrivalAt || departureAt))
  const previousStep = steps[previousIndex]
  const previousEnd = previousStep?.departureAt ?? previousStep?.arrivalAt

  if (!start || !previousStep || !previousEnd || Date.parse(start) >= Date.parse(previousEnd)) return null
  return `Cette étape commence avant la fin de l'étape ${previousIndex + 1}, ${previousStep.placeName}.`
}
