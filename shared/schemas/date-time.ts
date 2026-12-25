import { z } from 'zod'

const INVALID_DATE = 'Indique une date et une heure valides.'

// Heure sur place, sans fuseau : « 2027-04-12T14:00 ». Le serveur ajoute le fuseau du lieu.
export const localDateTimeSchema = z.iso
  .datetime({ local: true, precision: -1, error: INVALID_DATE })
  .length('2027-04-12T14:00'.length, INVALID_DATE)
  .refine(date => date >= '2000' && date < '2100', INVALID_DATE)

const INVALID_DAY = 'Indique une date valide.'

export const localDaySchema = z.iso
  .date(INVALID_DAY)
  .refine(day => day >= '2000' && day < '2100', INVALID_DAY)

export const localDayOrDateTimeSchema = z.union([localDaySchema, localDateTimeSchema], INVALID_DAY)
