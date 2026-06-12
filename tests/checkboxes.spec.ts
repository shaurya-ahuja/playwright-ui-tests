import { test, expect } from '@playwright/test';
import { CheckboxesPage } from '../pages/checkboxes.page';

test.describe('Checkbox Functionality', () => {
  let checkboxesPage: CheckboxesPage;

  test.beforeEach(async ({ page }) => {
    checkboxesPage = new CheckboxesPage(page);
    await checkboxesPage.goto();
  });

  test('checks an unchecked checkbox', async () => {
    const firstCheckbox = checkboxesPage.checkbox(0);

    // verifying initial state - checkbox 1 starts unchecked
    await expect(firstCheckbox).not.toBeChecked();

    await firstCheckbox.check();

    await expect(firstCheckbox).toBeChecked();
  });

  test('unchecks a checked checkbox', async () => {
    const secondCheckbox = checkboxesPage.checkbox(1);

    // verifying initial state - checkbox 2 starts checked
    await expect(secondCheckbox).toBeChecked();

    await secondCheckbox.uncheck();

    await expect(secondCheckbox).not.toBeChecked();
  });

  test('toggles both checkboxes and verifies final states', async () => {
    const firstCheckbox = checkboxesPage.checkbox(0);
    const secondCheckbox = checkboxesPage.checkbox(1);

    // initial state for both checkboxes
    await expect(firstCheckbox).not.toBeChecked();
    await expect(secondCheckbox).toBeChecked();

    // toggling both once
    await firstCheckbox.check();
    await secondCheckbox.uncheck();

    // now final states expected to be flipped
    await expect(firstCheckbox).toBeChecked();
    await expect(secondCheckbox).not.toBeChecked();
  });
});
