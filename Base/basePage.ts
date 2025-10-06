import { expect, type Page, type Locator } from '@playwright/test';

export class BasePage {
  protected page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async navigate(url: string) {
  await this.page.goto(url, {
    waitUntil: 'domcontentloaded',
    timeout: 60000
  });
}

  async getTitle(): Promise<string> {
    return this.page.title();
  }

  async expectURL(url: string) {
    await expect(this.page).toHaveURL(url);
  }

  async click(locator: Locator) {
    await locator.click();
  }

  async type(locator:Locator, text: string) {
    await locator.fill(text);
  }

  async selectDropdown(locator: Locator, value: string) {
    await locator.selectOption({ label: value });
  }
}