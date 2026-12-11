import { test as setup, expect } from '@playwright/test';
import { mkdir } from 'node:fs/promises';

setup('sign in to Magento Admin', async ({ page }) => {
  const { MAGENTO_BASE_URL, MAGENTO_ADMIN_PATH, MAGENTO_ADMIN_USER, MAGENTO_ADMIN_PASS } = process.env;
  if (![MAGENTO_BASE_URL, MAGENTO_ADMIN_PATH, MAGENTO_ADMIN_USER, MAGENTO_ADMIN_PASS].every(Boolean)) {
    throw new Error('Set MAGENTO_BASE_URL, MAGENTO_ADMIN_PATH, MAGENTO_ADMIN_USER and MAGENTO_ADMIN_PASS.');
  }

  await page.goto(new URL(MAGENTO_ADMIN_PATH, MAGENTO_BASE_URL.replace(/\/?$/, '/')).href);
  await page.locator('#username').evaluate((input, value) => { input.value = value; }, MAGENTO_ADMIN_USER);
  await page.locator('#login').evaluate((input, value) => { input.value = value; }, MAGENTO_ADMIN_PASS);
  await page.locator('.action-login').click();
  await expect(page.locator('#menu-magento-backend-stores')).toBeVisible();
  await mkdir('.auth', { recursive: true, mode: 0o700 });
  await page.context().storageState({ path: '.auth/admin.json' });
});
