import { expect } from '@playwright/test'
import { createBdd } from 'playwright-bdd'

const { Given, Then } = createBdd()

Given('I am on the home page', async ({ page }) => {
  await page.goto('/')
})

Then(
  'I should see the navbar with title {string}',
  async ({ page }, title: string) => {
    const navbar = page.locator('.navbar')
    await expect(navbar).toContainText(title)
  },
)

Then('I should see the todo input field', async ({ page }) => {
  await expect(page.locator('#todo-input')).toBeVisible()
  await expect(page.locator('#todo-input')).toHaveAttribute('placeholder', 'What needs to be done?')
})

Then('I should see the add button', async ({ page }) => {
  const addButton = page.getByRole('button', { name: 'Add' })
  await expect(addButton).toBeVisible()
})
