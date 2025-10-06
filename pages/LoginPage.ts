import { type Page } from '@playwright/test';
import { LoginLocators } from '../Locators/Login.locators'
import { BasePage } from '../Base/basePage';

export class LoginPage extends BasePage {

  constructor(page: Page) {
    super(page);
  }

  //Navigating
  async navigateToLogin() {
    await this.navigate('https://demoqa.com/login');
  }

  async login(username: string, password: string) {
    await this.type(this.page.locator(LoginLocators.usernameInput), username);
    await this.type(this.page.locator(LoginLocators.passwordInput), password);
    await this.click(this.page.locator('#login'));
  }
}