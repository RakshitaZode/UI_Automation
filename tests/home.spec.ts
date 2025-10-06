import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';
import { screenshotOnFailure } from '../utils/screenshotOnFailure';

test.describe('HomePage functionality', () => {

  test('Select dropdown value and verify radio button', async ({ page }, testInfo) => {
    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);

    // Login
    await loginPage.navigateToLogin();
    await loginPage.login('abcdefgh', 'Hello@1234');

    // Validating
    await expect(page).toHaveURL(/profile/);

    // DropDown
    await homePage.navigate('https://demoqa.com/select-menu');
    await homePage.selectDropdownValue('Yellow');

    await screenshotOnFailure(page, testInfo); //Taking ss if fail.
    const selectedValue = page.locator('#oldSelectMenu');
    await expect(selectedValue).toHaveValue('4'); 

    await screenshotOnFailure(page, testInfo);
    // Radio Buttons
    await homePage.navigate('https://demoqa.com/radio-button');
    await homePage.selectRadioYes();
     await page.waitForTimeout(1000);

    const radioResult = page.locator('.text-success');
    await expect(radioResult).toHaveText('Yes');
     await page.waitForTimeout(1000);
  });

});
