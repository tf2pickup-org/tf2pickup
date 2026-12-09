import { mergeTests } from '@playwright/test'
import { authUsers } from './auth-users'
import { waitForEmptyQueue } from './wait-for-empty-queue'
import { AdminQueuesPage } from '../pages/admin-queues.page'

export interface QueueHandle {
  slug: string
}

interface CreateQueueOptions {
  gamemode?: string
  launchMode?: 'auto' | 'captain'
  enable?: boolean
  // captain queues only; defaults to 0 so drafts start as soon as everybody is ready
  draftStartDelay?: number
}

// Queues a test creates through the admin panel; disabled and deleted again when the test ends.
export const queues = mergeTests(authUsers, waitForEmptyQueue).extend<{
  queues: { create: (options?: CreateQueueOptions) => Promise<QueueHandle> }
}>({
  queues: async ({ users }, use, testInfo) => {
    // other fixtures may close the admin's page (launchGame disposes its players)
    const admin = async () => new AdminQueuesPage(await users.getAdmin().page())
    const created: string[] = []

    await use({
      create: async ({ gamemode, launchMode, enable, draftStartDelay = 0 } = {}) => {
        const slug = `e2e-${testInfo.testId
          .toLowerCase()
          .replace(/[^a-z0-9]/g, '')
          .slice(-8)}-${testInfo.retry}-${created.length}`
        const page = await admin()
        await page.create({ slug, name: slug, gamemode, launchMode, enable })
        await page.expectFlash(`Queue ${slug} added`)
        created.push(slug)
        if (launchMode === 'captain') {
          const response = await (
            await users.getAdmin().page()
          ).request.post(`/admin/queues/${slug}/timers`, {
            form: {
              readyUpTimeout: '40',
              readyStateTimeout: '60',
              draftStartDelay: String(draftStartDelay),
            },
          })
          if (!response.ok()) throw new Error(`could not configure queue ${slug}`)
        }
        if (enable) {
          await page.expectFlash(`Queue ${slug} enabled`)
        }
        return { slug }
      },
    })

    for (const slug of created.reverse()) {
      const page = await admin()
      if (await page.isEnabled(slug)) {
        await page.disable(slug)
        await page.expectFlash(`Queue ${slug} disabled`)
      }
      await page.delete(slug)
    }
  },
})

export { expect } from './expect'
