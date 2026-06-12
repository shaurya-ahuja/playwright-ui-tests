import { test, expect } from '@playwright/test';
import { DynamicLoadingPage } from '../pages/dynamic-loading.page';

test.describe('Dynamic Loading', () => {
  let dynamicLoadingPage: DynamicLoadingPage;

  test.beforeEach(({ page }) => {
    dynamicLoadingPage = new DynamicLoadingPage(page);
  });

  // Example 1: Element on page that is hidden 
  // So, its in DOM but need to wait for loading
  test('Example 1: reveals hidden "Hello World!" after loading', async () => {
    await dynamicLoadingPage.goto(1);

    // Element is present in the DOM but not displayed.
    await expect(dynamicLoadingPage.finishText).toBeHidden();

    await dynamicLoadingPage.startLoading();

    // Loading spinner appears, then disappears when finished.
    await expect(dynamicLoadingPage.loadingIndicator).toBeHidden({ timeout: 10000 });

    await expect(dynamicLoadingPage.finishText).toBeVisible();
    await expect(dynamicLoadingPage.finishText).toHaveText('Hello World!');
  });

  // Example 2: Element rendered after the fact
  // So, not in DOM and need to wait for loading 
  test('Example 2: renders "Hello World!" into the DOM after loading', async () => {
    await dynamicLoadingPage.goto(2);

    // Element is not attached to the DOM yet.
    await expect(dynamicLoadingPage.finishText).not.toBeAttached();

    await dynamicLoadingPage.startLoading();

    // Loading spinner appears, then disappears when finished.
    await expect(dynamicLoadingPage.loadingIndicator).toBeHidden({ timeout: 10000 });

    await expect(dynamicLoadingPage.finishText).toBeVisible();
    await expect(dynamicLoadingPage.finishText).toHaveText('Hello World!');
  });
});