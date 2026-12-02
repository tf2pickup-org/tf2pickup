// Captures the key views at phone and desktop widths, e.g. before and after a change.
// Usage: pnpm screenshots [base URL] [output directory]; needs ENABLE_TEST_AUTH on the instance.
import { mkdir } from 'node:fs/promises'
import { resolve } from 'node:path'
import { chromium, devices, type Page } from '@playwright/test'
import { users } from '../tests/data'

const baseURL = process.argv[2] ?? 'http://localhost:3000'
const outDir = resolve(process.argv[3] ?? 'screenshots')
const steamId = process.env['SCREENSHOTS_STEAM_ID'] ?? users[0].steamId

const viewports = {
  phone: devices['iPhone 15'],
  desktop: { viewport: { width: 1440, height: 900 } },
}

interface View {
  name: string
  path: (page: Page) => Promise<string | undefined>
  only?: keyof typeof viewports
  open?: (page: Page) => Promise<void>
}

const openSheet = (button: RegExp, list: string) => async (page: Page) => {
  await page.getByRole('button', { name: button }).click()
  await page.locator(list).waitFor()
}

const views: View[] = [
  { name: 'queue', path: () => Promise.resolve('/') },
  {
    name: 'queue-chat',
    path: () => Promise.resolve('/'),
    only: 'phone',
    open: openSheet(/^Open chat/, '#chat-message-list'),
  },
  {
    name: 'queue-online',
    path: () => Promise.resolve('/'),
    only: 'phone',
    open: openSheet(/^Online players/, '#online-player-list'),
  },
  {
    name: 'game',
    path: async page => {
      await page.goto('/games')
      return (await page.locator('a[href^="/games/"]').first().getAttribute('href')) ?? undefined
    },
  },
  { name: 'admin-queues', path: () => Promise.resolve('/admin/queues') },
  { name: 'admin-queues-new', path: () => Promise.resolve('/admin/queues/new') },
]

await mkdir(outDir, { recursive: true })
const browser = await chromium.launch()
for (const [viewportName, options] of Object.entries(viewports)) {
  const context = await browser.newContext({ ...options, baseURL })
  const page = await context.newPage()
  await page.goto(`/auth/test?steamId=${steamId}`)
  for (const view of views) {
    if (view.only && view.only !== viewportName) continue
    const path = await view.path(page).catch(() => undefined)
    if (!path) {
      console.log(`skipped ${view.name}: nothing to show`)
      continue
    }
    await page.goto(path)
    await page.waitForLoadState('networkidle')
    const dismiss = page.locator('#dismiss-notifications-banner')
    if (await dismiss.isVisible()) await dismiss.click()
    await view.open?.(page)
    const file = resolve(outDir, `${view.name}-${viewportName}.png`)
    await page.screenshot({ path: file, fullPage: !view.open })
    console.log(file)
  }
  await context.close()
}
await browser.close()
