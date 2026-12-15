// Applique les migrations SQL de server/db/migrations qui ne l'ont pas encore été.
import { readdir, readFile } from 'node:fs/promises'
import postgres from 'postgres'

const MIGRATIONS_DIR = new URL('../server/db/migrations/', import.meta.url)
const FILE_PATTERN = /^\d{3}_[a-z0-9_]+\.sql$/

async function listMigrationFiles() {
  const files = (await readdir(MIGRATIONS_DIR)).filter(file => file.endsWith('.sql')).sort()

  const invalidFile = files.find(file => !FILE_PATTERN.test(file))
  if (invalidFile) {
    throw new Error(`Nom de fichier invalide : ${invalidFile} (attendu : 001_exemple.sql)`)
  }
  return files
}

async function listAppliedMigrations(sql) {
  await sql`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      filename text PRIMARY KEY,
      applied_at timestamptz NOT NULL DEFAULT now()
    )
  `
  const rows = await sql`SELECT filename FROM schema_migrations`
  return new Set(rows.map(row => row.filename))
}

async function applyMigration(sql, file) {
  const content = await readFile(new URL(file, MIGRATIONS_DIR), 'utf8')

  // Le fichier et son enregistrement réussissent ou échouent ensemble
  await sql.begin(async (tx) => {
    await tx.unsafe(content)
    await tx`INSERT INTO schema_migrations (filename) VALUES (${file})`
  })
}

async function migrate(sql) {
  const files = await listMigrationFiles()
  const applied = await listAppliedMigrations(sql)
  const pending = files.filter(file => !applied.has(file))

  if (pending.length === 0) {
    console.log('La base est déjà à jour.')
    return
  }

  for (const file of pending) {
    try {
      await applyMigration(sql, file)
    } catch (error) {
      throw new Error(`Échec de ${file}, aucune modification de ce fichier n'est gardée. ${error.message}`, { cause: error })
    }
    console.log(`Migration appliquée : ${file}`)
  }
}

const databaseUrl = process.env.NUXT_DATABASE_URL
if (!databaseUrl) {
  console.error('NUXT_DATABASE_URL est absente. Copie .env.example vers .env et renseigne-la.')
  process.exit(1)
}

const sql = postgres(databaseUrl, { max: 1, onnotice: () => {} })

try {
  await migrate(sql)
} catch (error) {
  console.error(error.message)
  process.exitCode = 1
} finally {
  await sql.end()
}
