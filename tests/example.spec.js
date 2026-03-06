// @ts-nocheck
import { test, expect } from '@playwright/test';
import defineConfig from '../playwright.config';  


test.describe('App smoke tests (headless)', () => {
  /** @type {string} */
  const url = defineConfig.use.baseURL;

  // console.log("app url: ",url)

  test.beforeEach(async ({ page}) => {
    await page.goto(url);
  });

  test('app loads successfully', async ({ page }) => {
    await expect(page).toHaveURL(url);
  });

  test('app displays main heading', async ({ page }) => {
    const heading = page.getByRole('heading', { name: 'Welcome to qa-test-app' });
    await expect(heading).toBeVisible();
    await expect(heading).toHaveText('Welcome to qa-test-app');
  });

  test('app displays welcome message', async ({ page }) => {
    const welcomeMessage = page.getByText('Your React application is running!');
    await expect(welcomeMessage).toBeVisible();
  });

  test('app root element exists', async ({ page }) => {
    const rootElement = page.locator('#root');
    await expect(rootElement).toBeVisible();
  });

  test('app has correct structure', async ({ page }) => {
    const header = page.locator('header');
    await expect(header).toBeVisible();
    await expect(header).toHaveClass(/bg-gray-800/);
  });
});
