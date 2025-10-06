import { type Page, type TestInfo } from '@playwright/test';

export async function screenshotOnFailure(page: Page, testInfo: TestInfo) {
  if (testInfo.status !== testInfo.expectedStatus) {
    try {
      // Take screenshot and attach it to the report
      const screenshotBuffer = await page.screenshot({ fullPage: true });
      await testInfo.attach('screenshot-on-failure', {
        body: screenshotBuffer,
        contentType: 'image/png',
      });

      console.log('🖼️ Screenshot captured and attached to report.');
    } catch (err) {
      console.error('❌ Failed to take or attach screenshot:', err);
    }
  }
}
