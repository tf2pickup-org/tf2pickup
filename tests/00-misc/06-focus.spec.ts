import { mergeTests } from '@playwright/test'
import { authUsers } from '../fixtures/auth-users'
import { expect } from '../fixtures/expect'
import { waitForEmptyQueue } from '../fixtures/wait-for-empty-queue'
import { QueuePage } from '../pages/queue.page'
import { defaultQueueSlug } from '../queue-slots'

const test = mergeTests(authUsers, waitForEmptyQueue)

test('Tab starts at the same place after Back as on a fresh queue page @6v6 @9v9', async ({
  page,
  users,
}) => {
  const player = await users.getNext().queuePage()
  await player.goto()
  await player.joinQueue('scout-1')

  const queue = new QueuePage(page)
  const link = queue.slot('scout-1').locator.getByRole('link')
  const logo = page.getByRole('link', { name: /logo$/ })
  for (const hash of ['', '#queue-toolbar']) {
    // Changing only the fragment would keep the previous document.
    await page.goto('about:blank')
    await page.goto(`/q/${defaultQueueSlug()}${hash}`)
    const first = hash ? link : logo
    await page.keyboard.press('Tab')
    await expect(first).toBeFocused()

    await link.press('Enter')
    await page.waitForURL('**/players/*')
    await expect(link).toBeHidden()
    await page.goBack()
    await expect(link).toBeVisible()
    await expect(page.locator('#queue-toolbar')).toHaveAttribute('tabindex', '-1')
    await page.keyboard.press('Tab')
    await expect(first).toBeFocused()
  }

  await queue.gamesLink().press('Enter')
  await page.waitForURL('/games')
  await expect(link).toBeHidden()
  await page.keyboard.press('Tab')
  await expect(logo).toBeFocused()
  await player.leaveQueue()
})

test('Back restores the Tab starting point at a plain heading @6v6 @9v9', async ({ page }) => {
  // A percent-encoded P exercises the same lookup as a non-Latin heading.
  await page.goto('/players#%50')
  const heading = page.getByRole('heading', { name: 'P', exact: true })
  const first = page.locator('section').filter({ has: heading }).getByRole('link').first()
  await first.press('Enter')
  await page.waitForURL('**/players/*')
  await expect(heading).toBeHidden()
  await page.goBack()
  await expect(heading).toBeVisible()
  await expect(heading).not.toHaveAttribute('tabindex')
  await page.keyboard.press('Tab')
  await expect(first).toBeFocused()
})
