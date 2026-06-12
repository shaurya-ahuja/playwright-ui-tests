import { Page, Locator } from '@playwright/test';

export class DynamicLoadingPage {
  readonly page: Page;
  readonly startButton: Locator;
  readonly loadingIndicator: Locator;
  readonly finishText: Locator;

  constructor(page: Page) {
    this.page = page;
    this.startButton = page.locator('#start button');
    this.loadingIndicator = page.locator('#loading');
    this.finishText = page.locator('#finish');
  }

  // Example 1: Element on page that is hidden 
  // Example 2: Element rendered after the fact
  async goto(example: 1 | 2 = 1) {
    await this.page.goto(`/dynamic_loading/${example}`);
  }

  async startLoading() {
    await this.startButton.click();
  }
}
