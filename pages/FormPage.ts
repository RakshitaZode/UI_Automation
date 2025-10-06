import { type Page, expect } from '@playwright/test';
import { studentFormLocators } from '../Locators/form.locator';

export class FormPage {
  constructor(private page: Page) {}

  //navigating
  async navigateToForm() {
    await this.page.goto('https://demoqa.com/forms', { waitUntil: 'domcontentloaded' });
    await this.page.click(studentFormLocators.practiceFormMenu);
    await expect(this.page).toHaveURL(/automation-practice-form/);
  }

  //Filling Details
  async fillBasicDetails(first: string, last: string, email: string, gender: 'Male' | 'Female' | 'Other', mobile: string) {
    await this.page.fill(studentFormLocators.firstName, first);
    await this.page.fill(studentFormLocators.lastName, last);
    await this.page.fill(studentFormLocators.email, email);

    if (gender === 'Male') await this.page.click(studentFormLocators.genderMale);
    if (gender === 'Female') await this.page.click(studentFormLocators.genderFemale);
    if (gender === 'Other') await this.page.click(studentFormLocators.genderOther);

    await this.page.fill(studentFormLocators.mobile, mobile);
  }

  //Selecting DOB
  async selectDateOfBirth(date: string) {
    
    await this.page.click(studentFormLocators.dateOfBirth);
    await this.page.fill(studentFormLocators.dateOfBirth, date);
    await this.page.keyboard.press('Enter');
  }

  //Adding Subject
  async addSubject(subject: string) {
    await this.page.fill(studentFormLocators.subjects, subject);
    await this.page.keyboard.press('Enter');
  }

  //Selecting Hobbies
  async selectHobbies(hobbies: string[]) {
  
  await this.page.evaluate(() => {
    const banner = document.querySelector('#fixedban');
    if (banner) banner.remove();
  });

  for (const hobby of hobbies) {
    if (hobby === 'Sports') 
      await this.page.locator(studentFormLocators.hobbiesSports).scrollIntoViewIfNeeded();
      await this.page.locator(studentFormLocators.hobbiesSports).click({ force: true });

    if (hobby === 'Reading') 
      await this.page.locator(studentFormLocators.hobbiesReading).scrollIntoViewIfNeeded();
      await this.page.locator(studentFormLocators.hobbiesReading).click({ force: true });

    if (hobby === 'Music') 
      await this.page.locator(studentFormLocators.hobbiesMusic).scrollIntoViewIfNeeded();
      await this.page.locator(studentFormLocators.hobbiesMusic).click({ force: true });
  }
}

//Uploading file
  async uploadFile(filePath: string) {
    await this.page.setInputFiles(studentFormLocators.uploadPicture, filePath);
  }

  //Filling Address
  async fillAddress(address: string) {
    await this.page.fill(studentFormLocators.currentAddress, address);
  }

  async submitForm() {
  //Scrolling
  await this.page.locator(studentFormLocators.submitButton).scrollIntoViewIfNeeded();

  // Force click
  await this.page.locator(studentFormLocators.submitButton).click({ force: true });

  //Waiting
  await this.page.locator('#example-modal-sizes-title-lg').waitFor({ state: 'visible' });
}

//Validation
  async validateSubmission(first: string, email: string) {
    await expect(this.page.locator(studentFormLocators.modalDialog)).toBeVisible();
    await expect(this.page.locator(studentFormLocators.modalDialog)).toContainText(first);
    await expect(this.page.locator(studentFormLocators.modalDialog)).toContainText(email);
    await this.page.click(studentFormLocators.closeModal);
  }
}