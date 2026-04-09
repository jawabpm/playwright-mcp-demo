import { test, expect } from '@playwright/test';

test('TodoMVC basic flow', async ({ page }) => {
  await page.goto('https://demo.playwright.dev/todomvc');

  const input = page.getByPlaceholder('What needs to be done?');

  await input.fill('Learn Playwright MCP');
  await input.press('Enter');

  await input.fill('Test with Copilot');
  await input.press('Enter');

  await input.fill('Review with Claude');
  await input.press('Enter');

  const items = page.locator('.todo-list li');
  await expect(items).toHaveCount(3);

  await items.nth(0).getByRole('checkbox').check();
  await expect(items.nth(0)).toHaveClass(/completed/);
});