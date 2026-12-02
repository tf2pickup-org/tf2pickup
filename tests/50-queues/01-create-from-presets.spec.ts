import { expect, queues } from '../fixtures/queues'
import { AdminQueuesPage } from '../pages/admin-queues.page'
import { queuePresets } from '../../src/queues/presets'
import { gamemodeConfigs } from '../../src/gamemodes/configs'
import { Gamemode } from '../../src/shared/types/gamemode'

// the approved catalog: one row per heading, tiles in this order
const presetRows: [string, string[]][] = [
  ['6v6', ['auto-6v6', 'auto-6v6-restricted', 'captain-6v6']],
  ['9v9 · Highlander', ['auto-9v9', 'auto-9v9-restricted', 'captain-9v9']],
  ['Other formats', ['auto-bball', 'auto-ultiduo', 'auto-4v4', 'auto-ultitrio']],
]

queues('shows every preset as a tile @multi-queue', async ({ users }) => {
  const admin = new AdminQueuesPage(await users.getAdmin().page())
  await admin.goto()
  for (const [group, slugs] of presetRows) {
    const tiles = await admin.page
      .getByRole('region', { name: group, exact: true })
      .getByRole('article')
      .evaluateAll(articles => articles.map(article => article.getAttribute('aria-label')))
    expect(tiles).toEqual(slugs.map(slug => `Queue ${slug}`))
  }
  for (const preset of queuePresets) {
    const tile = admin.row(preset.slug)
    await expect(tile).toContainText(preset.eyebrow)
    await expect(tile).toContainText(preset.description)
    await expect(tile).not.toContainText('Custom')
  }
  await expect(admin.page.getByRole('link', { name: /Add custom queue/ })).toHaveAttribute(
    'href',
    '/admin/custom-queue',
  )
})

// independent examples from the approved pools; ETF2L publishes no 4v4 or ultitrio configs
const mapExamples: Record<Gamemode, { name: string; execConfig: string }> = {
  [Gamemode.sixes]: { name: 'cp_process_f12', execConfig: 'etf2l_6v6_5cp' },
  [Gamemode.highlander]: { name: 'pl_upward_f12', execConfig: 'etf2l_9v9_stopwatch' },
  [Gamemode.ultiduo]: { name: 'ultiduo_baloo_v2', execConfig: 'etf2l_ultiduo' },
  [Gamemode.bball]: { name: 'bball_tf_v2', execConfig: 'etf2l_bball' },
  [Gamemode.fours]: { name: 'koth_product_final', execConfig: '' },
  [Gamemode.ultitrio]: { name: 'ultitrio_caffa_final8', execConfig: '' },
}

for (const gamemode of Object.values(Gamemode)) {
  queues(
    `a custom ${gamemode} queue starts with the default ${gamemode} map pool @multi-queue`,
    async ({ queues, users }) => {
      const page = await users.getAdmin().page()
      await page.goto(`/admin/custom-queue?gamemode=${gamemode}`)
      const example = mapExamples[gamemode]
      const configless = example.execConfig === ''
      const previewItems = page.getByRole('list', { name: 'Base map pool' }).getByRole('listitem')
      await expect(previewItems.filter({ hasText: example.name })).toContainText(
        configless ? 'no config' : example.execConfig,
      )
      if (configless) {
        await expect(previewItems.filter({ hasNotText: 'no config' })).toHaveCount(0)
      }

      const { slug } = await queues.create({ gamemode })
      const admin = new AdminQueuesPage(page)
      await admin.goto()
      const row = admin.row(slug)
      await expect(row).toContainText('Custom')
      await expect(row).toContainText(`${gamemode} · Auto`)
      await expect(admin.enabledSwitch(slug)).not.toBeChecked()

      await page.goto(`/admin/queues/${slug}`)
      await expect(page.getByLabel('Require player verification')).not.toBeChecked()
      if (gamemodeConfigs[gamemode].autoBalance) {
        await expect(page.getByLabel('Player skill threshold', { exact: true })).not.toBeChecked()
      }

      const pool = await (await users.getAdmin().adminPage()).mapPool(slug)
      expect(pool).toContainEqual(example)
      if (configless) {
        expect(pool.filter(({ execConfig }) => execConfig !== '')).toEqual([])
      }
    },
  )
}
