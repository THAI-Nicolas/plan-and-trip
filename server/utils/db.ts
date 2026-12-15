import postgres from 'postgres'

const { databaseUrl } = useRuntimeConfig()

if (!databaseUrl) {
  throw new Error('NUXT_DATABASE_URL est absente. Copie .env.example vers .env et renseigne-la.')
}

// Connexion unique, partagée par toutes les routes de l'API
export const sql = postgres(databaseUrl, {
  // Ferme les connexions inutilisées, notamment après un rechargement en développement
  idle_timeout: 20,
  // Colonnes en snake_case dans la base, propriétés en camelCase dans le code
  transform: postgres.camel
})
