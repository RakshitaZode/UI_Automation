import { test } from '@playwright/test';
import { FormPage } from '../pages/FormPage';

test.describe('Student Registration Form', () => {
  test('Fill and submit student form', async ({ page }) => {
    const formPage = new FormPage(page);

    // Navigating
    await formPage.navigateToForm();

    // Details
    await formPage.fillBasicDetails('John', 'Doe', 'john.doe@test.com', 'Male', '9876543210');

    // DOB
    await formPage.selectDateOfBirth('03 Oct 2025');

    // Subjects
    await formPage.addSubject('Maths');
    await formPage.addSubject('English');

    // Hobbies
    await formPage.selectHobbies(['Sports', 'Music']);

    // Uploading Pictures
    await formPage.uploadFile('tests/resources/testpic.png'); // ensure file exists in repo

    // Address
    await formPage.fillAddress('123 Test Street, Demo City');

    // Submit
    await formPage.submitForm();

    // Validating
    await formPage.validateSubmission('John', 'john.doe@test.com');
  });
});