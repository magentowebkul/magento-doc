import { expect } from '@playwright/test';

export async function expand(page, id) {
  const fieldset = page.locator(`fieldset#${id}`);
  const header = page.locator(`a[id="${id}-head"]`);
  await expect(header).toBeVisible();
  if (!(await fieldset.isVisible())) {
    await header.click();
  }
  await expect(fieldset).toBeVisible();
  return fieldset.locator('..');
}

export async function selectExample(page, id, value) {
  const field = page.locator(`#${id}`);
  await expect(field).toBeAttached();
  await field.evaluate((element, example) => {
    element.value = example;
    element.dispatchEvent(new Event('change', { bubbles: true }));
  }, value);
}
