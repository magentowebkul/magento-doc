import { test, expect } from '@playwright/test';
import { readFile, mkdir } from 'node:fs/promises';
import { expand, selectExample } from './_helpers.js';

const prefix = 'carriers_wk_store_pickup';
const manifest = JSON.parse(await readFile(new URL('../scripts/screenshots.manifest.json', import.meta.url)));

test('capture Store Pickup configuration', async ({ page }) => {
  const admin = new URL(process.env.MAGENTO_ADMIN_PATH, process.env.MAGENTO_BASE_URL.replace(/\/?$/, '/'));
  await page.route('**/system_config/state/**', (route) => route.fulfill({ json: {} }));
  await page.goto(admin.href, { waitUntil: 'domcontentloaded' });
  const configuration = page.locator('#menu-magento-backend-stores .item-system-config > a');
  await expect(configuration).toBeAttached();
  await page.goto(await configuration.evaluate((link) => link.href), { waitUntil: 'domcontentloaded' });
  const methods = page.locator('.admin__page-nav a[href*="/section/carriers"]');
  await expect(methods).toBeAttached();
  await page.goto(await methods.evaluate((link) => link.href), { waitUntil: 'domcontentloaded' });
  await expect(page.locator(`#${prefix}-head`)).toBeVisible();
  await page.waitForFunction(() => window.Fieldset && window.FormElementDependenceController);
  await expand(page, prefix);

  // Set example values in the browser only. Leave Magento configuration untouched.
  await selectExample(page, `${prefix}_active`, '1');
  await expect(page.locator(`#${prefix}_title`)).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
  await mkdir('artifacts', { recursive: true });

  for (const shot of manifest.screenshots.filter(({ spec }) => spec === 'settings-config')) {
    let target;
    if (!shot.group) {
      target = page.locator(`#${prefix} > table`).first();
    } else {
      target = await expand(page, `${prefix}_${shot.group}`);
    }
    for (const [name, value] of Object.entries(shot.options ?? {})) {
      const group = shot.group ? `_${shot.group}` : '';
      await selectExample(page, `${prefix}${group}_${name}`, value);
    }
    const key = page.locator(`#${prefix}_maps_api_key`);
    await key.evaluate((element) => {
      element.value = '';
      element.placeholder = 'Enter your Google Maps API key';
    });
    await target.screenshot({ path: `artifacts/${shot.id}.png`, animations: 'disabled' });
  }
});
