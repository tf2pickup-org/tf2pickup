import { expect, queues } from '../fixtures/queues'
import { AdminQueuesPage } from '../pages/admin-queues.page'

queues('resets a modified preset @multi-queue', async ({ users }) => {
  const slug = 'auto-9v9-restricted'
  const page = await users.getAdmin().page()
  const admin = new AdminQueuesPage(page)

  await page.goto(`/admin/queues/${slug}`)
  await page.getByLabel('Player skill threshold value', { exact: true }).fill('1.5')
  await page.getByRole('button', { name: 'Save' }).click()
  await expect(page.getByText('Configuration saved')).toBeVisible()

  await admin.goto()
  await expect(admin.row(slug)).toContainText('Modified')

  await page.goto(`/admin/queues/${slug}`)
  page.once('dialog', dialog => dialog.accept())
  await page.getByRole('button', { name: 'Reset to preset' }).click()
  await expect(page.getByText(`Queue ${slug} reset to its preset`)).toBeVisible()
  await expect(page.getByLabel('Player skill threshold value', { exact: true })).toHaveValue('2')
  await expect(page.getByRole('button', { name: 'Reset to preset' })).toHaveCount(0)

  await admin.goto()
  await expect(admin.row(slug)).not.toContainText('Modified')
})

queues('offers captain mode only where the gamemode has it @multi-queue', async ({ users }) => {
  const page = await users.getAdmin().page()
  await page.goto('/admin/custom-queue')
  await expect(page.locator('input[name="launchMode"][value="captain"]')).toBeEnabled()

  await Promise.all([
    page.waitForResponse(response => response.url().includes('/admin/custom-queue?')),
    page.locator('label', { has: page.locator('input[value="ultiduo"]') }).click(),
  ])
  await expect(page.locator('input[name="launchMode"][value="captain"]')).toBeDisabled()
  await expect(page.getByRole('list', { name: 'Base map pool' })).toContainText('ultiduo_baloo_v2')
  await expect(page.getByLabel('Player skill threshold', { exact: true })).toHaveCount(0)
})

queues('keeps the form when a queue cannot be added @multi-queue', async ({ users }) => {
  const page = await users.getAdmin().page()
  const admin = new AdminQueuesPage(page)
  await admin.create({ slug: 'auto-6v6', name: 'Late night', gamemode: '9v9' })
  await admin.expectFlash('queue auto-6v6 already exists')
  await expect(page.getByLabel('Name', { exact: true })).toHaveValue('Late night')
  await expect(page.locator('input[name="gamemode"][value="9v9"]')).toBeChecked()
  await expect(page.getByRole('list', { name: 'Base map pool' })).toContainText('koth_proot_b5b')
})
