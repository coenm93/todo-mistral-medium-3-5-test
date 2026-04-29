import { expect } from '@playwright/test'
import { createBdd } from 'playwright-bdd'

const { When, Then } = createBdd()

When('I enter {string} in the todo input', async ({ page }, text: string) => {
  const input = page.locator('#todo-input')
  await input.fill(text)
})

When('I click the Add button', async ({ page }) => {
  const addButton = page.getByRole('button', { name: 'Add' })
  await addButton.click()
})

When('I click the Add button with empty input', async ({ page }) => {
  const addButton = page.getByRole('button', { name: 'Add' })
  await addButton.click()
})

When('I press Enter key', async ({ page }) => {
  const input = page.locator('#todo-input')
  await input.press('Enter')
})

When('I add todo {string}', async ({ page }, text: string) => {
  const input = page.locator('#todo-input')
  await input.fill(text)
  await page.getByRole('button', { name: 'Add' }).click()
})

When('I reload the page', async ({ page }) => {
  await page.reload()
})

When('I enter a 250 character text in the todo input', async ({ page }) => {
  const longText = 'a'.repeat(250)
  const input = page.locator('#todo-input')
  await input.fill(longText)
})

Then('I should see {string} in the todo list', async ({ page }, text: string) => {
  await expect(page.getByText(text, { exact: false })).toBeVisible()
})

Then('the todo input should be cleared', async ({ page }) => {
  const input = page.locator('#todo-input')
  await expect(input).toHaveValue('')
})

Then('the focus should return to the todo input', async ({ page }) => {
  const input = page.locator('#todo-input')
  await expect(input).toBeFocused()
})

Then('{string} should be stored in localStorage', async ({ page }, text: string) => {
  const todos = await page.evaluate(() => {
    return JSON.parse(localStorage.getItem('todos-v1') || '[]')
  })
  expect(todos.some((t: { text: string }) => t.text === text)).toBeTruthy()
})

Then('I should see the error message {string}', async ({ page }, message: string) => {
  const errorElement = page.locator('#todo-error')
  await expect(errorElement).toBeVisible()
  await expect(errorElement).toHaveText(message)
})

Then('no new todo should be added', async ({ page }) => {
  const todos = await page.evaluate(() => {
    return JSON.parse(localStorage.getItem('todos-v1') || '[]')
  })
  expect(todos).toHaveLength(0)
})

Then('I should not see any error message', async ({ page }) => {
  const errorElement = page.locator('#todo-error')
  await expect(errorElement).not.toBeVisible()
})

Then('{string} should appear before {string}', async ({ page }, firstText: string, secondText: string) => {
  const listItems = page.locator('[role="row"]').all()
  const texts = await Promise.all((await listItems).map(async (item) => await item.textContent()))
  const firstIndex = texts.findIndex((t) => (t || '').includes(firstText))
  const secondIndex = texts.findIndex((t) => (t || '').includes(secondText))
  expect(firstIndex).toBeLessThan(secondIndex)
})

Then('the first todo text length should be 200', async ({ page }) => {
  const todos = await page.evaluate(() => {
    return JSON.parse(localStorage.getItem('todos-v1') || '[]')
  })
  expect(todos[0].text.length).toBe(200)
})

Then('the Add button should be disabled', async ({ page }) => {
  const addButton = page.getByRole('button', { name: 'Add' })
  await expect(addButton).toBeDisabled()
})

Then('the Add button should be enabled', async ({ page }) => {
  const addButton = page.getByRole('button', { name: 'Add' })
  await expect(addButton).toBeEnabled()
})

Then('I should see the character counter', async ({ page }) => {
  const counter = page.getByText(/\d+\/200/)
  await expect(counter).toBeVisible()
})
