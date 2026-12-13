import { authUsers as test } from '../fixtures/auth-users'
import { expect } from '../fixtures/expect'

test('Escape closes the profile menu and restores focus @6v6 @9v9', async ({ users }) => {
  const page = await users.getNext().page()
  await page.goto('/')
  const trigger = page.locator('#open-profile-menu-button')
  const menu = page.locator('#profile-menu')

  await trigger.focus()
  await page.keyboard.press('Enter')
  await page.keyboard.press('Tab')
  await expect(menu.getByRole('link', { name: 'My profile' })).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(menu).toBeHidden()
  await expect(page.locator('#profile')).not.toHaveAttribute('data-open')
  await expect(trigger).toBeFocused()

  await trigger.click()
  await expect(menu).toBeVisible()
  await trigger.click()
  await expect(menu).toBeHidden()
})
