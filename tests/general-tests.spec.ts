import { test, expect } from '@playwright/test';
import { SystemConfigPage } from '../src/pages/SystemConfigPage';

test.describe('GEN-005 - Steps labels', () => {
  test('displays Step 1, Step 2, Step 3, Summary in the steps panel', async ({ page }) => {
    const appUrl = process.env.APP_URL ?? 'https://screencloudsqa.lovable.app/';
    const systemConfigPage = new SystemConfigPage(page);

    await systemConfigPage.goto(appUrl);

    await expect(systemConfigPage.consoleHeading).toBeVisible();
    await expect(systemConfigPage.stepper).toBeVisible();

    const expectedLabels = ['Step 1', 'Step 2', 'Step 3', 'Summary'];

    await expect(systemConfigPage.visibleStepLabels).toHaveText(expectedLabels);

    await expect(systemConfigPage.stepFourLabel).toHaveCount(0);
  });
});
