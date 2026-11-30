import { devices } from '@playwright/test'
import { randomUUID } from 'node:crypto'
import { authUsers as test } from '../fixtures/auth-users'
import { expect } from '../fixtures/expect'

for (const device of ['iPhone SE', 'iPhone 15'] as const) {
  test(`shows chat and online players on ${device} @6v6 @9v9`, async ({ browser, users }) => {
    const user = users.getFirst()
    await user.page()
    const context = await browser.newContext({
      ...devices[device],
      storageState: await user.browserContext.storageState(),
    })

    try {
      const history = `Mobile chat history ${randomUUID()}`
      const historyLength = 20
      for (let index = 1; index <= historyLength; index++) {
        const response = await context.request.post('/chat', {
          form: { message: `${index}: ${history}` },
        })
        expect(response.status()).toBe(201)
      }

      const page = await context.newPage()
      await page.goto('/')
      // headless Chromium denies notifications; the test adds its own banners below
      const dismissNotifications = page.locator('#dismiss-notifications-banner')
      if (await dismissNotifications.isVisible()) await dismissNotifications.tap()
      const sidebar = page.getByRole('dialog', { name: 'Chat and online players' })
      const sheet = page.locator('#queue-sheet')
      const chatButton = page.getByRole('button', { name: /^Open chat/ })
      await expect(sheet).toBeHidden()
      await chatButton.tap()
      await expect(sidebar).toBeVisible()
      await expect(page.locator('#queue-toolbar')).toBeInViewport()
      const toolbarBottom = await page
        .locator('#queue-toolbar')
        .evaluate(toolbar => toolbar.getBoundingClientRect().bottom)
      const sheetTop = await sidebar.evaluate(element => element.getBoundingClientRect().top)
      expect(sheetTop).toBeGreaterThanOrEqual(toolbarBottom)

      const messageList = page.locator('#chat-message-list')
      const input = page.getByPlaceholder('Write a message…')
      await expect(input).not.toBeFocused()
      await expect(messageList).toBeInViewport()
      expect(await messageList.evaluate(list => list.scrollHeight > list.clientHeight)).toBe(true)

      await expect(input).toBeInViewport()
      await expect(
        messageList.getByText(`${historyLength}: ${history}`, { exact: true }),
      ).toBeInViewport()

      const addBanner = (height: string) =>
        page.locator('.queue-alerts').evaluate((alerts, height) => {
          const banner = document.createElement('div')
          banner.style.height = height
          alerts.prepend(banner)
        }, height)
      const toolbarBottomNow = () =>
        page.locator('#queue-toolbar').evaluate(toolbar => toolbar.getBoundingClientRect().bottom)

      await addBanner('40px')
      await expect(async () => {
        const movedToolbarBottom = await toolbarBottomNow()
        expect(movedToolbarBottom).toBeGreaterThan(toolbarBottom)
        const movedSheetTop = await sidebar.evaluate(element => element.getBoundingClientRect().top)
        expect(movedSheetTop).toBeGreaterThanOrEqual(movedToolbarBottom)
      }).toPass()

      await addBanner('200vh')
      const viewportHeight = page.viewportSize()!.height
      const sheetHeight = async () => (await sidebar.boundingBox())!.height
      const closeButton = sidebar.getByRole('button', { name: 'Close sheet' })
      const controlsInViewport = async () => {
        for (const element of [closeButton, input]) {
          const box = (await element.boundingBox())!
          expect(box.y).toBeGreaterThanOrEqual(0)
          expect(box.y + box.height).toBeLessThanOrEqual(viewportHeight)
        }
      }
      await expect(controlsInViewport).toPass()
      const collapsedHeight = await sheetHeight()

      await input.focus()
      await expect.poll(sheetHeight).toBeGreaterThan(collapsedHeight)
      await expect(controlsInViewport).toPass()

      const message = `Mobile chat ${randomUUID()}`
      await input.fill(message)
      await expect(input).toBeFocused()
      await page.getByRole('button', { name: 'Send message' }).tap()
      await expect(messageList.getByText(message)).toBeInViewport()

      await sidebar.getByRole('button', { name: /^Online/ }).tap()
      const onlinePlayers = page.locator('#online-player-list')
      await expect(onlinePlayers.getByRole('link').first()).toBeInViewport()
      await sidebar.getByRole('button', { name: 'Close sheet' }).tap()
      await expect(sheet).toBeHidden()
      await expect(chatButton).toBeFocused()
      await page.getByRole('button', { name: /^Online players/ }).tap()
      await expect(onlinePlayers.getByRole('link').first()).toBeInViewport()
      await sidebar.getByRole('button', { name: 'Close sheet' }).tap()
      await expect(sheet).toBeHidden()

      const unread = `Unread ${randomUUID()}`
      expect((await context.request.post('/chat', { form: { message: unread } })).status()).toBe(
        201,
      )
      await expect(chatButton).toHaveAccessibleName('Open chat, unread messages')
      await chatButton.tap()
      await expect(messageList.getByText(unread)).toBeInViewport()
      await expect(chatButton).toHaveAccessibleName('Open chat')
    } finally {
      await context.close()
    }
  })
}
