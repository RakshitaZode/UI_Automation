import { test, expect } from '@playwright/test';
import { TablePage } from '../pages/TablePage';

test.describe('WebTables Form functionality', () => {
  test('Add a new record and validate it', async ({ page }) => {
    const tablePage = new TablePage(page);

    // Navigating
    await tablePage.navigateToForm();

    // Clicking on Add Button
    await tablePage.clickAddButton();

    // Filling
    const uniqueEmail = 'user' + Date.now() + '@test.com';
    await tablePage.fillForm('John', 'Doe', uniqueEmail, '28', '50000', 'QA');

    // Submit
    await tablePage.submitForm();

    // Validating
    await tablePage.validateRecord(uniqueEmail);
    await page.waitForTimeout(1000);

  });
});