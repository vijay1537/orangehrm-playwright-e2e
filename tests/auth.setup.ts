import { test as setup, expect } from '../fixtures/fixtures';

const authFile = 'playwright/.auth/user.json';

setup('authenticate', async ({ page, loginPage }) => {
  await loginPage.goto();
  await loginPage.login('admin', 'admin123');
  await page.waitForURL('**/dashboard/index');
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
  await page.context().storageState({ path: authFile });
});
