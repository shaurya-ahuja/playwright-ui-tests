import { test, expect } from '@playwright/test';
import { DropdownPage } from '../pages/dropdown.page';

test.describe('Dropdown Functionality', () => {
  let dropdownPage: DropdownPage;

  test.beforeEach(async ({ page }) => {
    dropdownPage = new DropdownPage(page);
    await dropdownPage.goto();
  });

  test('selects Option 1 and verifies it', async () => {
    await dropdownPage.selectByValue('1');

    await expect(dropdownPage.dropdown).toHaveValue('1');
    await expect(
      dropdownPage.dropdown.locator('option:checked')
    ).toHaveText('Option 1');
  });

  test('selects Option 2 and verifies it', async () => {
    await dropdownPage.selectByValue('2');

    await expect(dropdownPage.dropdown).toHaveValue('2');
    await expect(
      dropdownPage.dropdown.locator('option:checked')
    ).toHaveText('Option 2');
  });
});
