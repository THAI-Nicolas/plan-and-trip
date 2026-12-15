import postgres from 'postgres'

const { databaseUrl } = useRuntimeConfig()

if (!databaseUrl) {
  throw new Error('NUXT_DATABASE_URL n\'existe pas. Complète le .env .')
}

export const sql = postgres(databaseUrl, {
  idle_timeout: 20,
  transform: postgres.camel
})
