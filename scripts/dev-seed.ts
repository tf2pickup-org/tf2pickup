// Starts the dev server on a throwaway database with test auth and a few fake players in the
// queue. Usage: pnpm dev:seed (honors APP_PORT, MONGODB_URI host and QUEUE_CONFIG).
import { spawn } from 'node:child_process'
import { chromium } from '@playwright/test'
import { MongoClient } from 'mongodb'
import { secondsToMilliseconds } from 'date-fns'
import { users } from '../tests/data'
import { queueSlots } from '../tests/queue-slots'

const port = process.env['APP_PORT'] ?? '3000'
const websiteUrl = process.env['WEBSITE_URL'] ?? `http://localhost:${port}`
const queueConfig = process.env['QUEUE_CONFIG'] ?? '6v6'
const mongoUri = new URL(process.env['MONGODB_URI'] ?? 'mongodb://localhost:27017')
mongoUri.pathname = '/tf2pickup-dev-seed'

const [admin, ...rest] = users
const queued = rest.slice(0, 5)
const idle = rest.slice(5, 8)
const chat = [
  [admin, 'welcome to the seeded dev instance'],
  [queued[0]!, 'need a medic'],
  [queued[1]!, 'gl hf'],
  [idle[0]!, 'joining after this one'],
] as const

const client = await MongoClient.connect(mongoUri.toString())
await client.db().dropDatabase()

const app = spawn('node_modules/.bin/tsx', ['--watch', 'src/main.ts'], {
  stdio: 'inherit',
  env: {
    // placeholders for settings a local instance never uses; none of them are secrets
    STEAM_API_KEY: 'dev-seed',
    KEY_STORE_PASSPHRASE: 'dev-seed',
    GAME_SERVER_SECRET: 'dev-seed',
    LOG_RELAY_ADDRESS: 'localhost',
    LOG_RELAY_PORT: '9871',
    SUPER_USER: admin.steamId,
    ...process.env,
    // keep the developer's .env (and its integrations) out of the seeded instance
    DOTENV_CONFIG_PATH: '/dev/null',
    APP_PORT: port,
    WEBSITE_URL: websiteUrl,
    MONGODB_URI: mongoUri.toString(),
    QUEUE_CONFIG: queueConfig,
    ENABLE_TEST_AUTH: 'true',
    TELEMETRY_DISABLED: 'true',
  },
})

const browser = await chromium.launch()
process.on('exit', () => app.kill())
process.on('SIGINT', () => process.exit())
process.on('SIGTERM', () => process.exit())
app.on('exit', code => process.exit(code ?? 1))

while (
  !(await fetch(websiteUrl).then(
    response => response.ok,
    () => false,
  ))
) {
  await new Promise(resolve => setTimeout(resolve, secondsToMilliseconds(1)))
}

await client
  .db()
  .collection('players')
  .insertMany(
    [admin, ...queued, ...idle].map(user => ({
      steamId: user.steamId,
      name: user.name,
      joinedAt: new Date(),
      avatar: {
        small: 'https://avatars.steamstatic.com/fef49e7fa7e1997310d705b2a6158ff8dc1cdfeb.jpg',
        medium:
          'https://avatars.steamstatic.com/fef49e7fa7e1997310d705b2a6158ff8dc1cdfeb_medium.jpg',
        large: 'https://avatars.steamstatic.com/fef49e7fa7e1997310d705b2a6158ff8dc1cdfeb_full.jpg',
      },
      roles: 'roles' in user ? user.roles : [],
      hasAcceptedRules: true,
      cooldownLevel: 0,
      preferences: {},
      stats: { totalGames: 0, gamesByClass: {} },
    })),
  )
await client.close()

// each fake player keeps a page open so it stays online and in the queue
const slots = queueSlots(queueConfig)
const pages = new Map<string, Awaited<ReturnType<typeof browser.newPage>>>()
for (const user of [admin, ...queued, ...idle]) {
  const page = await browser.newPage({ baseURL: websiteUrl })
  await page.goto(`/auth/test?steamId=${user.steamId}`)
  pages.set(user.steamId, page)
}

for (const user of queued) {
  const join = pages
    .get(user.steamId)!
    .getByRole('button', { name: `Join queue on slot ${slots.next().value!}` })
  await join.click()
  await join.waitFor({ state: 'hidden' })
}

for (const [user, message] of chat) {
  await pages.get(user.steamId)!.request.post('/chat', { form: { message } })
}

console.log(`
dev:seed ready at ${websiteUrl} (database ${mongoUri.pathname.slice(1)})
  sign in as ${admin.name} (admin): ${websiteUrl}/auth/test?steamId=${admin.steamId}
  ${queued.length} players in the queue, ${idle.length} more online; Ctrl+C to stop
`)
