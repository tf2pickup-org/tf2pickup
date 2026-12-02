import { expect, queues } from '../fixtures/queues'
import { AdminQueuesPage } from '../pages/admin-queues.page'
import { queuePresets } from '../../src/queues/presets'
import { gamemodeConfigs } from '../../src/gamemodes/configs'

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

for (const preset of queuePresets) {
  queues(
    `creates a custom queue from the ${preset.slug} preset @multi-queue`,
    async ({ queues, users }) => {
      const { slug } = await queues.create({ template: preset.slug })
      const page = await users.getAdmin().page()
      const admin = new AdminQueuesPage(page)

      await admin.goto()
      const row = admin.row(slug)
      await expect(row).toContainText('Custom')
      await expect(row).toContainText(
        `${preset.gamemode} · ${preset.launchMode === 'auto' ? 'Auto' : 'Captain'}`,
      )
      await expect(admin.enabledSwitch(slug)).not.toBeChecked()

      await page.goto(`/admin/queues/${slug}`)
      const threshold = page.getByLabel('Player skill threshold', { exact: true })
      if (preset.launchMode === 'captain' || !gamemodeConfigs[preset.gamemode].autoBalance) {
        await expect(threshold).toHaveCount(0)
      } else {
        await expect(threshold).toBeChecked({ checked: preset.skillThreshold !== undefined })
      }
      if (preset.skillThreshold !== undefined) {
        await expect(page.getByLabel('Player skill threshold value', { exact: true })).toHaveValue(
          String(preset.skillThreshold),
        )
      }
      await expect(page.getByLabel('Require player verification')).toBeChecked({
        checked: preset.requireVerification ?? false,
      })

      expect(await (await users.getAdmin().adminPage()).mapPool(slug)).toEqual(
        preset.maps.map(({ name, execConfig }) => ({ name, execConfig: execConfig ?? '' })),
      )
    },
  )
}
