import { test, expect } from '@playwright/test'

test('psmc.ir homepage and tariff calculator', async ({ page }) => {
  const response = await page.goto(process.env.ENVIRONMENT_URL ?? 'https://psmc.ir')
  expect(response?.status()).toBeLessThan(400)

  // Homepage loads with the main heading, navigation and booking form
  await expect(page.getByRole('heading', { level: 1, name: 'مرکز تخصصی طب کار پیام سلامت' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'نوبت‌دهی آنلاین' }).first()).toBeVisible()
  await expect(page.getByRole('button', { name: 'ثبت نوبت و صدور برگه نوبت‌دهی' })).toBeVisible()

  // Tariff calculator: driver health card package for 10 people gets a 10% discount
  await page.getByRole('button', { name: /پکیج کارت سلامت رانندگان/ }).click()
  await page.getByRole('spinbutton').fill('10')

  await expect(page.getByText('تخفیف سازمانی (۱۰٪)')).toBeVisible()
  await expect(page.getByText('۶٬۷۵۰٬۰۰۰', { exact: true })).toBeVisible()
})
