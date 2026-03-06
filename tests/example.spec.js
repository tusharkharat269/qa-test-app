// @ts-nocheck
import { test, expect } from '@playwright/test';
import defineConfig from '../playwright.config';  


test.describe('Car Blog home page', () => {
  /** @type {string} */
  const url = defineConfig.use.baseURL;

  // console.log("app url: ",url)

  test.beforeEach(async ({ page}) => {
    const mockPosts = Array.from({ length: 7 }, (_, index) => ({
      id: index + 1,
      title: `Test Post ${index + 1}`,
      category: index % 2 === 0 ? 'Reviews' : 'News',
      publishedAt: `2024-0${(index % 8) + 1}-0${(index % 9) + 1}T10:00:00Z`,
      excerpt: 'A quick summary of the post content for testing purposes.',
      featuredImage: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80',
      slug: `test-post-${index + 1}`,
      views: 1000 - index * 10,
      featured: index === 0,
      tags: ['performance', 'design', 'tech'].slice(0, (index % 3) + 1),
    }));

    await page.route('**/api/posts**', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ posts: mockPosts }),
      });
    });

    await page.route('**/api/tags**', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ tags: ['performance', 'design', 'tech'] }),
      });
    });

    await page.goto(url);
  });

  test('app loads successfully', async ({ page }) => {
    await expect(page).toHaveURL(url);
  });

  test('renders the hero section', async ({ page }) => {
    const heading = page.getByRole('heading', { name: 'Test Post 1' });
    await expect(heading).toBeVisible();
  });

  test('shows latest posts grid', async ({ page }) => {
    const cards = page.locator('article');
    await expect(cards).toHaveCount(6);
  });

  test('renders the header navigation', async ({ page }) => {
    const nav = page.getByRole('navigation');
    await expect(nav).toBeVisible();
    await expect(nav).toContainText('Home');
  });

  test('shows sidebar content on desktop', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    const sidebarHeading = page.getByRole('heading', { name: 'Popular Posts' });
    await expect(sidebarHeading).toBeVisible();
  });
});
