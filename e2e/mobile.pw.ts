import { test, expect } from '@playwright/test'
import { preview, type PreviewServer } from 'vite'
let server: PreviewServer
test.beforeAll(async () => {
  server = await preview({
    configFile: false,
    preview: { host: '127.0.0.1', port: 43197, strictPort: true },
  })
})
test.afterAll(async () => {
  await server?.close()
})
test('mobile log, import, edit and offline reload', async ({ page, context }) => {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  const tap = (name: string) => page.getByRole('button', { name, exact: true }).first().click()
  const field = (k: string) => page.locator('input[name="' + k + '"]')
  await page.goto('/')
  await expect(page.getByRole('status')).toHaveText('Uloženo', { timeout: 15000 })
  await tap('Profil')
  await tap('Import a export')
  await page.locator('textarea').fill('2x8 90 @ RPE 9\n1x6 95 @ RPE 10\n3x10 75\n???')
  await expect(page.getByText(/Zkontrolujte hodnoty/)).toBeVisible()
  await tap('Uložit · 3')
  await tap('Deník')
  await expect(page.getByText('e1RM · 117 kg')).toBeVisible()
  await tap('Zapsat')
  await field('sets').fill('1')
  await field('reps').fill('1')
  await field('kg').fill('120')
  await field('rpe').fill('10')
  await tap('Uložit')
  await expect(page.getByText('e1RM · 120 kg')).toBeVisible()
  await tap('Upravit')
  await tap('+2,5')
  await tap('Uložit')
  await expect(page.getByText('e1RM · 122,5 kg')).toBeVisible()
  await page.waitForFunction(
    async () => !!(await navigator.serviceWorker.getRegistration())?.active,
    undefined,
    { timeout: 5000 },
  )
  await expect(page.getByRole('status')).toHaveText('Uloženo')
  await context.setOffline(true)
  await tap('Upravit')
  await tap('+2,5')
  await tap('Uložit')
  await expect(page.getByText('e1RM · 125 kg')).toBeVisible()
  await page.reload({ waitUntil: 'domcontentloaded', timeout: 8000 })
  await tap('Deník')
  await expect(page.getByText('e1RM · 125 kg')).toBeVisible()
  await context.setOffline(false)
  await expect(page.getByRole('status')).toHaveText('Uloženo', { timeout: 15000 })
  await expect(page.locator('.ku-card')).toHaveCount(4)
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
  expect(errors).toEqual([])
})
