import { expect, type Page } from '@playwright/test'
import { queuePresets } from '../../src/queues/presets'

export class AdminQueuesPage {
  constructor(public readonly page: Page) {}

  async goto() {
    await this.page.goto('/admin/queues')
  }

  row(slug: string) {
    return this.page.getByRole('article', { name: `Queue ${slug}`, exact: true })
  }

  async create(props: {
    slug: string
    name: string
    template?: string | undefined
    gamemode?: string | undefined
    launchMode?: 'auto' | 'captain' | undefined
    enable?: boolean | undefined
  }) {
    const preset = queuePresets.find(({ slug }) => slug === props.template)
    const gamemode = preset?.gamemode ?? props.gamemode ?? '6v6'
    const launchMode = props.launchMode ?? preset?.launchMode ?? 'auto'
    // a preset of another launch mode isn't offered; its counterpart has the same maps
    const template =
      preset?.launchMode === launchMode
        ? preset
        : queuePresets.find(p => p.gamemode === preset?.gamemode && p.launchMode === launchMode)

    await this.page.goto('/admin/custom-queue')
    await this.pick('gamemode', gamemode)
    await this.pick('launchMode', launchMode)
    const select = this.page.getByLabel('Start from')
    const value = template ? `preset:${template.slug}` : ''
    if ((await select.inputValue()) !== value) {
      await this.refresh(async () => {
        await select.selectOption(value)
      })
    }
    await this.page.getByLabel('Name', { exact: true }).fill(props.name)
    await this.page.getByLabel('Slug').fill(props.slug)
    await this.page
      .getByRole('button', { name: props.enable ? 'Create and enable' : 'Create queue' })
      .click()
  }

  // picking another format renders the form again
  private async pick(name: 'gamemode' | 'launchMode', value: string) {
    const radio = this.page.locator(`input[name="${name}"][value="${value}"]`)
    if (await radio.isChecked()) return
    await this.refresh(async () => {
      await this.page.locator('label', { has: radio }).click()
    })
  }

  // waits until the form is swapped, so nothing is typed into the old one
  private async refresh(change: () => Promise<void>) {
    const form = await this.page.locator('#add-queue-form').elementHandle()
    await change()
    await this.page.waitForFunction(old => !old.isConnected, form)
  }

  enabledSwitch(slug: string) {
    return this.row(slug).getByRole('switch', { name: `Queue ${slug} enabled` })
  }

  async enable(slug: string) {
    await this.toggle(slug, 'enable')
  }

  async disable(slug: string) {
    await this.toggle(slug, 'disable')
  }

  private async toggle(slug: string, action: 'enable' | 'disable') {
    await this.goto()
    // disabling a queue with players in it asks first
    const accept = (dialog: { accept: () => Promise<void> }) => dialog.accept()
    this.page.on('dialog', accept)
    try {
      await Promise.all([
        this.page.waitForResponse(`**/admin/queues/${slug}/${action}`),
        // the slider covers the checkbox, as it does for a player
        this.enabledSwitch(slug).locator('..').click(),
      ])
    } finally {
      this.page.off('dialog', accept)
    }
  }

  deleteButton(slug: string) {
    return this.page.getByRole('button', { name: `Delete queue ${slug}` })
  }

  async delete(slug: string) {
    await this.page.goto(`/admin/queues/${slug}`)
    this.page.once('dialog', dialog => dialog.accept())
    await this.deleteButton(slug).click()
    await this.page.waitForURL('**/admin/queues')
    await expect(this.row(slug)).toHaveCount(0)
  }

  orderItem(slug: string) {
    return this.page.getByRole('listitem', { name: `Queue order ${slug}`, exact: true })
  }

  async move(slug: string, direction: 'up' | 'down') {
    await this.goto()
    const before = await this.index(slug)
    await this.orderItem(slug).focus()
    await Promise.all([
      this.page.waitForResponse('**/admin/all-queues/order'),
      this.page.keyboard.press(direction === 'up' ? 'ArrowLeft' : 'ArrowRight'),
    ])
    await expect.poll(() => this.index(slug)).toBe(before + (direction === 'up' ? -1 : 1))
  }

  async dragAbove(slug: string, target: string) {
    await this.goto()
    await Promise.all([
      this.page.waitForResponse('**/admin/all-queues/order'),
      this.orderItem(slug)
        .locator('[data-drag-handle]')
        .dragTo(this.orderItem(target), { targetPosition: { x: 2, y: 10 } }),
    ])
  }

  async moveToTop(slug: string) {
    await this.goto()
    while ((await this.index(slug)) > 0) {
      await this.move(slug, 'up')
    }
  }

  // position among the enabled queues, 0 being the default one
  async index(slug: string) {
    const names = await this.page
      .getByRole('listitem', { name: /^Queue order / })
      .evaluateAll(items => items.map(item => item.getAttribute('aria-label')))
    return names.indexOf(`Queue order ${slug}`)
  }

  async isEnabled(slug: string) {
    await this.goto()
    return await this.enabledSwitch(slug).isChecked()
  }

  async expectFlash(message: string | RegExp) {
    await expect(this.page.getByText(message)).toBeVisible()
  }
}
