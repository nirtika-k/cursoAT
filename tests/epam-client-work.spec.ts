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

  // PART-2: APPEND EXPLORE AND ASSERTION SECTION HERE
  // DO NOT CLOSE THE TEST FUNCTION YET.
