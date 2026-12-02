import { expect, queues } from '../fixtures/queues'
import { AdminQueuesPage } from '../pages/admin-queues.page'

queues('disabling a queue kicks its players @multi-queue', async ({ queues, users }) => {
  const { slug } = await queues.create({ template: 'auto-ultiduo', enable: true })
  const admin = new AdminQueuesPage(await users.getAdmin().page())
  await admin.moveToTop(slug)

  const player = await users.byName('BellBoy').queuePage()
  await player.goto()
  await player.slot('soldier-1').join()
  await admin.goto()
  await expect(admin.row(slug)).toContainText('1/4 in queue')
  await expect(admin.enabledSwitch(slug)).toHaveAttribute('data-confirm-change', /1 player is/)

  await admin.disable(slug)
  await admin.expectFlash(`Queue ${slug} disabled`)
  await expect(admin.row(slug)).toContainText('Disabled')

  await player.goto()
  await expect(player.page.getByLabel(/^Queue slot /)).not.toHaveCount(4)
  await expect(player.page.getByRole('button', { name: 'Leave queue' })).toHaveCount(0)
})

queues(
  'asks before removing players who joined after the page was rendered @multi-queue',
  async ({ queues, users }) => {
    const { slug } = await queues.create({ template: 'auto-ultiduo', enable: true })
    const admin = new AdminQueuesPage(await users.getAdmin().page())
    await admin.moveToTop(slug)
    await admin.goto()
    await expect(admin.enabledSwitch(slug)).not.toHaveAttribute('data-confirm-change')

    const player = await users.byName('BellBoy').queuePage()
    await player.goto()
    await player.slot('soldier-1').join()

    await admin.enabledSwitch(slug).locator('..').click()
    const prompt = admin.page.getByRole('alertdialog', { name: `Confirm disabling queue ${slug}` })
    await expect(prompt).toContainText('1 player is in this queue')
    await expect(admin.enabledSwitch(slug)).toBeChecked()
    await player.goto()
    await expect(player.page.getByRole('button', { name: 'Leave queue' })).toBeVisible()

    await prompt.getByRole('button', { name: 'Disable', exact: true }).click()
    await admin.expectFlash(`Queue ${slug} disabled`)
    await expect(admin.row(slug)).toContainText('Disabled')

    await player.goto()
    await expect(player.page.getByRole('button', { name: 'Leave queue' })).toHaveCount(0)
  },
)
