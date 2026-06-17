import { type Locator, type Page } from '@playwright/test';

export class SystemConfigPage {
  readonly consoleHeading: Locator;
  readonly systemConfigHeading: Locator;
  readonly stepper: Locator;
  readonly visibleStepLabels: Locator;
  readonly stepFourLabel: Locator;
  readonly serviceNameInput: Locator;
  readonly regionSelect: Locator;
  readonly prioritySlider: Locator;
  readonly enableAlertsToggle: Locator;
  readonly nextButton: Locator;

  constructor(private readonly page: Page) {
    this.consoleHeading = page.getByRole('heading', { name: 'Service Deployment Console' });
    this.systemConfigHeading = page.getByRole('heading', { name: 'System Configuration' });

    this.stepper = page
      .locator('div')
      .filter({ hasText: 'System Config' })
      .filter({ hasText: 'Schedule' })
      .filter({ hasText: 'Permissions' })
      .filter({ hasText: 'Review' })
      .first();

    this.visibleStepLabels = this.stepper.getByText(/^(Step [1-3]|Summary)$/);
    this.stepFourLabel = this.stepper.getByText('Step 4', { exact: true });

    this.serviceNameInput = page.getByPlaceholder('e.g. payments-api');
    this.regionSelect = page.getByLabel('Region');
    this.prioritySlider = page.locator('input[type="range"]');
    this.enableAlertsToggle = page.locator('button[aria-pressed]').first();
    this.nextButton = page.getByRole('button', { name: /Next/ });
  }

  async goto(appUrl: string): Promise<void> {
    await this.page.goto(appUrl);
  }
}
