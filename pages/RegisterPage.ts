import { type Page } from '@playwright/test';
import { BasePage } from '../Base/basePage';
import { RegisterLocators } from '../Locators/register.locators';

export class RegisterPage extends BasePage {

  // Navigating
  async navigateToLogin() {
    await this.page.goto('https://demoqa.com/login', { waitUntil: 'domcontentloaded', timeout: 60000 });
  }

  // Clicking on new user button
  async clickNewUser() {
    await this.click(this.page.locator(RegisterLocators.newUserButton));
  }

  // Filling registration form and clicking on submit
  async register(first: string, last: string, username: string, password: string) {
    await this.type(this.page.locator(RegisterLocators.firstnameInput), first);
    await this.type(this.page.locator(RegisterLocators.lastnameInput), last);
    await this.type(this.page.locator(RegisterLocators.usernameInput), username);
    await this.type(this.page.locator(RegisterLocators.passwordInput), password);

    // Handling popup
    this.page.once('dialog', async dialog => {
      console.log('Popup message:', dialog.message());
      await dialog.accept();
    });

    await this.click(this.page.locator(RegisterLocators.registerButton));
  }

  // Clicking on back to login
  async clickBackToLogin() {
    await this.click(this.page.locator(RegisterLocators.backToLoginButton));
  }
}