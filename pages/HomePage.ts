import type { Locator } from 'playwright/test';
import { BasePage } from '../Base/basePage';
import { homeLocators } from '../Locators/Home.locator';

export class HomePage extends BasePage {
  

  async selectDropdownValue(option: string) {
    await this.selectDropdown(this.page.locator(homeLocators.dropdown), option);
  }
    

  async selectRadioYes() {
    await this.click(this.page.locator(homeLocators.radioYes));
  }
    

  async selectRadioImpressive() {
    await this.click(this.page.locator(homeLocators.radioImpressive));
  }
}
