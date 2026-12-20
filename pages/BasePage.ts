import { Page} from '@playwright/test';

export class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async selectOption(dropdownName: string, option: string) {
    await this.page.locator('.oxd-input-group').filter({ hasText: dropdownName }).locator('.oxd-select-text').click();
    await this.page.getByRole('option', { name: option, exact: true }).click();
    
  }

}