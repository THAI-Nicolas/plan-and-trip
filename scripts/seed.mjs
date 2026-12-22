// Crée ou réinitialise les comptes de démo.
import { Hash } from '@adonisjs/hash'
import { Scrypt } from '@adonisjs/hash/drivers/scrypt'
import postgres from 'postgres'

const DEFAULT_PASSWORD = 'plan-and-trip'

const ACCOUNTS = [
  { email: 'gratuit@planandtrip.test', display_name: 'Démo Gratuit', color: 'blue', plan: 'free', plan_period: null },
  { email: 'pro@planandtrip.test', display_name: 'Démo Pro', color: 'yellow', plan: 'pro', plan_period: 'yearly' }
]

async function seedAccount(sql, account, passwordHash) {
  const user = {
    ...account,
    password_hash: passwordHash,
    plan_since: account.plan === 'pro' ? new Date() : null
  }

  await sql`
    INSERT INTO users ${sql(user)}
    ON CONFLICT (lower(email)) DO UPDATE SET
      password_hash = excluded.password_hash,
      display_name = excluded.display_name,
      color = excluded.color,
      plan = excluded.plan,
      plan_period = excluded.plan_period,
      plan_since = excluded.plan_since,
      session_version = users.session_version + 1,
      updated_at = now()
  `
}

const databaseUrl = process.env.NUXT_DATABASE_URL
if (!databaseUrl) {
  console.error('NUXT_DATABASE_URL est absente. Copie .env.example vers .env et renseigne-la.')
  process.exit(1)
}

const sql = postgres(databaseUrl, { max: 1 })

try {
  const hash = new Hash(new Scrypt({}))
  const password = process.env.SEED_PASSWORD || DEFAULT_PASSWORD

  for (const account of ACCOUNTS) {
    await seedAccount(sql, account, await hash.make(password))
    console.log(`Compte prêt : ${account.email}`)
  }
} catch (error) {
  console.error(`Échec du seed. ${error.message}`)
  process.exitCode = 1
} finally {
  await sql.end()
}
