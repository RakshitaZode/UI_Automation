import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Login functionality', () => {

  test('Login with valid username and password', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // Login
    await loginPage.navigateToLogin();

    
    await loginPage.login('abcdefgh', 'Hello@1234');

    // Validating Successful Login
    await expect(page).toHaveURL(/profile/);
   await expect (page.locator('#userName-value')).toHaveText('abcdefgh');
  });

});
