// tests/epam-client-work.spec.ts
import { test, expect } from '@playwright/test';

test('EPAM - Services -> Explore Our Client Work shows Client Work heading', async ({ page }) => {
  // PART-1: navigate to EPAM home page and accept cookies if present
  await page.goto('https://www.epam.com/');

  // Best-effort: accept cookie banner if present
  try {
    const acceptBtn = page.locator('#onetrust-accept-btn-handler, button:has-text("Accept"), button:has-text("Accept All")');
    if (await acceptBtn.count() > 0) await acceptBtn.first().click();
  } catch {
    // ignore if not present
  }

  // Click Services from header. Use stable selector fallback.
  const servicesLink = page.locator('a[href="/services"], nav >> text=Services');
  await servicesLink.first().click();

  // Wait for Services page (allow some tolerance for slow loads)
  await expect(page).toHaveURL(/\/services/);

  // PART-2: click Explore Our Client Work and verify Client Work heading
  // Click "Explore Our Client Work" link (case-insensitive)
  const exploreLink = page.locator('a:has-text("Explore Our Client Work"), a:has-text("Explore our client work"), text=Explore our client work');

  // Handle the possibility the link opens a new tab
  const [newPage] = await Promise.all([
    page.context().waitForEvent('page').catch(() => null),
    exploreLink.first().click(),
  ]);

  const targetPage = newPage ?? page;

  // If a new tab opened, wait for it to load
  if (newPage) await targetPage.waitForLoadState('load');

  // Wait for navigation to client work page (adjust regex if path differs)
  await expect(targetPage).toHaveURL(/client-work|clientworks|client-work/);

  // Verify "Client Work" heading or visible text
  const heading = targetPage.getByRole('heading', { name: /Client Work/i }).first();
  if (await heading.count() > 0) {
    await expect(heading).toBeVisible({ timeout: 5000 });
  } else {
    await expect(targetPage.locator('text=Client Work')).toBeVisible({ timeout: 5000 });
  }

});
