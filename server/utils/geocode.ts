import type { H3Event } from 'h3'
import type { Place } from '#shared/types/place'
import { z } from 'zod'

const CACHE_DAYS = 30
const MAX_PLACES = 6
// Une étape n'est ni une rue ni une adresse. « other » contient les îles et les sites naturels.
const LAYERS = ['city', 'district', 'state', 'country', 'other']

const photonSchema = z.object({
  features: z.array(z.object({
    geometry: z.object({
      coordinates: z.tuple([z.number(), z.number()])
    }),
    properties: z.object({
      name: z.string().optional(),
      county: z.string().optional(),
      state: z.string().optional(),
      country: z.string().optional()
    })
  }))
})

type PhotonFeature = z.infer<typeof photonSchema>['features'][number]

function toPlace(name: string, { geometry, properties }: PhotonFeature): Place {
  const { county, state, country = null } = properties
  const [longitude, latitude] = geometry.coordinates
  const regions = new Set([county, state].filter(region => region && region !== name))

  return { name, region: [...regions].join(', ') || null, country, latitude, longitude }
}

// Photon renvoie parfois un même lieu deux fois, par exemple une ville et son centre
function toUniquePlaces(features: PhotonFeature[]) {
  const places = new Map<string, Place>()

  for (const feature of features) {
    const { name } = feature.properties
    if (!name) continue
    const place = toPlace(name, feature)
    const key = [place.name, place.region, place.country].join('|')
    if (!places.has(key)) places.set(key, place)
  }
  return [...places.values()].slice(0, MAX_PLACES)
}

async function fetchPlaces(query: string) {
  try {
    const response = await $fetch<unknown>(useRuntimeConfig().photonUrl, {
      query: { q: query, lang: 'fr', limit: MAX_PLACES * 2, layer: LAYERS },
      timeout: 5000,
      retry: 0
    })
    return toUniquePlaces(photonSchema.parse(response).features)
  } catch (error) {
    console.error('Photon ne répond pas correctement.', error)
    throw createError({
      statusCode: 502,
      message: 'La recherche de lieux ne répond pas. Réessaie dans un instant.'
    })
  }
}

async function readCachedPlaces(query: string) {
  const [cached] = await sql<{ places: Place[] }[]>`
    SELECT places
    FROM geocode_cache
    WHERE query = ${query} AND fetched_at > now() - make_interval(days => ${CACHE_DAYS})
  `
  return cached?.places
}

async function cachePlaces(query: string, places: Place[]) {
  await sql`
    DELETE FROM geocode_cache
    WHERE fetched_at <= now() - make_interval(days => ${CACHE_DAYS})
  `
  await sql`
    INSERT INTO geocode_cache (query, places)
    VALUES (${query}, ${sql.json(places)})
    ON CONFLICT (query) DO UPDATE SET places = excluded.places, fetched_at = now()
  `
}

export async function searchPlaces(event: H3Event, userId: string, query: string) {
  const cachedPlaces = await readCachedPlaces(query)
  if (cachedPlaces) return cachedPlaces

  // Photon est gratuit mais ralentit les usages intensifs : seules les recherches qu'il reçoit comptent
  reserveAttempt(event, [{ key: `geocode:${userId}`, max: 100, windowMinutes: 15 }], 'Trop de recherches.')

  const places = await fetchPlaces(query)
  if (places.length > 0) await cachePlaces(query, places)
  return places
}
