import { test } from '@playwright/test';
import { RegisterPage } from '../pages/RegisterPage';

test('Register new user on DemoQA', async ({ page }) => {
  const registerPage = new RegisterPage(page);

  // Login
  await registerPage.navigateToLogin();

  // Clicking on New User
  await registerPage.clickNewUser();
  await page.waitForTimeout(1000);


  const uniqueUsername = 'user' + Date.now();
  await registerPage.register('John', 'Doe', uniqueUsername, 'Password@123');
  await page.waitForTimeout(1000);

  // Clicking on Back to Login Button.
  await registerPage.clickBackToLogin();
  await page.waitForTimeout(1000);
});

