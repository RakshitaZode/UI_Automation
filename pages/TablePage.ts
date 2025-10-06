import { type Page, expect } from '@playwright/test';
import { tableLocators } from '../Locators/Table.locators';

export class TablePage {
  constructor(private page: Page) {}

  async navigateToForm() {
  await this.page.goto('https://demoqa.com/webtables', { waitUntil: 'domcontentloaded' , timeout: 120000});
}

//Clicking on add button
  async clickAddButton() {
    await this.page.click(tableLocators.addButton);
  }

  async fillForm(first: string, last: string, email: string, age: string, salary: string, department: string) {
    await this.page.fill(tableLocators.firstName, first);
    await this.page.fill(tableLocators.lastName, last);
    await this.page.fill(tableLocators.email, email);
    await this.page.fill(tableLocators.age, age);
    await this.page.fill(tableLocators.salary, salary);
    await this.page.fill(tableLocators.department, department);
  }

  //Clicking on submit form
  async submitForm() {
    await this.page.click(tableLocators.submitButton);
  }

  //Validation or assertion
  async validateRecord(email: string) {
    const row = this.page.locator(tableLocators.tableRows).filter({ hasText: email });
    await expect(row).toBeVisible();
  }
}