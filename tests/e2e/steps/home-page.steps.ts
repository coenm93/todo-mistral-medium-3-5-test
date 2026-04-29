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

Then('I should see the {string} heading', async ({ page }, heading: string) => {
  await expect(page.getByText(heading, { exact: true })).toBeVisible()
})

Then('I should see instructions to get started', async ({ page }) => {
  await expect(page.getByText('Your app starts here')).toBeVisible()
  await expect(page.getByText('src/pages/HomePage.tsx')).toBeVisible()
})

Then(
  'the page title should contain {string}',
  async ({ page }, title: string) => {
    await expect(page).toHaveTitle(new RegExp(title))
  },
)
