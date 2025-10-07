Playwright with TypeScript UI Automation Framework
--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

This project is a UI Automation Framework built using Playwright with TypeScript. It automates web application scenarios on the DemoQA website.

The framework follows the Page Object Model (POM) structure and includes:

1.Page classes for different functions
2.Separate locator files
3.Test cases under test folder
4.Screenshot capture on failure
5.Allure reporting integration

Project Structure
------------------------------------------------------------------------------------------------
playwright (project name)

Base                    //folder
-basepage.ts            //file

//Includes all locators inside the webpage
locators                //folder
-form.locator.ts        //file
-Home.locator.ts        //file
-Login.locators.ts      //file
-register.locators.ts   //file
-Table.locators.ts      //file

//Includes all method to call on testpage
pages                   //folder
-FormPage.ts            //file
-HomePage.ts            //file
-LoginPage.ts           //file
-RegisterPage.ts        //file
-TablePage.ts           //file

//Calls all Methods
tests                   //folder
-form.spec.ts           //file
-home.spec.ts           //file
-login.spec.ts          //file
-register.spec.ts       //file
-table.spec.ts          //file

//Holds screenshot on failure
utils                   //folder
-screenshotOnFailure.ts //file

//Reports
allure-results

SetUp Instructions
----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
1.Pre-Requisites

Node.js
npm
Visual Studion (Any other IDE)
Git

2.Clone the Repository

- git clone https://github.com/RakshitaZode/UI_Automation.git

Then we need to navigate to the project folder
- cd playwright

2.Add Dependencies

npm install

3.Install Playwright browsers

Playwright needs browsers to run tests. Run:
npx playwright install

4.Running the Tests

Run all tests:
npx playwright test

Run specific test file:
npx playwright test tests/form.spec.ts

Run tests in headed mode (browser UI):
npx playwright test --headed

Run tests in debug mode:
npx playwright test --debug

5.Screenshots on Failure

If a test fails, a screenshot is automatically captured and saved in test-results/.
We can open them manually to check what went wrong during the test.
We have done (screenshot: 'only-on-failure') in playwright.config.ts file

6.Allure Reporting
(A) Generate Allure results

After test execution, run:
npx allure generate ./allure-results --clean

(B)Open Allure Report in Browsers
npm run allure:serve








