import type { Step } from '#shared/types/step'

export const getStepItems = (steps: Step[]) => steps.map(({ id, placeName }, index) => ({ label: `${index + 1}. ${placeName}`, value: id }))
