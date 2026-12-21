import { test, expect } from '@playwright/test';
import { readFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

const rawJson = JSON.parse(
  readFileSync(resolve(process.cwd(), 'docs/pricing/craft-and-code-pricing.json'), 'utf8')
) as {
  plans: Array<{ name: string; category: string; price: number; timeline: string; features: Array<{ name: string }> }>;
  addons: Array<{ name: string; price: number }>;
  terms: string[];
};

const screenshotDir =
  '/Users/ketanmandlik/.gemini/antigravity/brain/86ee8e1e-375a-4bd7-8c87-2fdd1a5a2b99/screenshots/pricing';
mkdirSync(screenshotDir, { recursive: true });

test.describe('Pricing Section', () => {
  test('navigation, categories, 16 plans, inheritance resolution, popovers, details, comparison, addons, FAQ and themes', async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    const skip = page.getByRole('button', { name: /skip intro/i });
    if (await skip.isVisible()) await skip.click();
    await page.evaluate(() => document.fonts.ready);

    const pricing = page.locator('#pricing');
    const cardByName = (name: string) =>
      pricing.locator('.pr-card').filter({ has: page.getByRole('heading', { name, exact: true }) });

    // 1. Navigation sequence & anchor navigation
    await page.getByRole('button', { name: 'Menu', exact: true }).click();
    const navLinks = await page.locator('.menu-dialog nav a').allInnerTexts();
    expect(navLinks.map((t) => t.replace(/\s+/g, ' ').trim())).toEqual([
      '01 Home',
      '02 Services',
      '03 Solutions',
      '04 Pricing',
      '05 Process',
      '06 About',
      '07 Contact',
    ]);
    await page.getByRole('link', { name: '04 Pricing' }).click();
    await expect(page).toHaveURL(/#pricing$/);

    await expect(pricing.locator('#pricing-title')).toBeVisible();
    await expect(pricing.locator('.pr-kicker')).toContainText('TRANSPARENT PRICING');
    await expect(pricing.locator('.pr-lead')).toContainText('From your first website to your next big innovation');

    // 2. Default tab: Website Development (4 plans + Recommended on Professional)
    const tabs = pricing.getByRole('tab');
    await expect(tabs).toHaveCount(4);
    await expect(pricing.getByRole('tab', { name: 'Website Development' })).toHaveAttribute('aria-selected', 'true');
    await expect(pricing.locator('.pr-card')).toHaveCount(4);
    await expect(pricing.locator('.pr-card.is-recommended h3')).toHaveText(['Professional']);
    await expect(cardByName('Starter')).toContainText('₹4,999+');
    await expect(cardByName('Professional')).toContainText('₹9,999+');
    await expect(cardByName('Premium')).toContainText('₹19,999+');
    await expect(cardByName('Elite')).toContainText('₹34,999+');

    await pricing.locator('.pr-grid').scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    await page.screenshot({ path: resolve(screenshotDir, 'light-1440-websites.png') });

    // 3. Individual service info popover (click + Escape dismissal)
    const infoBtn = pricing.getByRole('button', { name: 'Explain Up to 8 sections' });
    await infoBtn.click();
    const popover = pricing.getByRole('dialog', { name: 'Up to 8 sections details' });
    await expect(popover).toBeVisible();
    await expect(popover).toContainText('Increase the total section allowance to eight');
    await expect(popover).toContainText('Replaces Single-page website');
    await page.screenshot({ path: resolve(screenshotDir, 'light-1440-popover.png') });
    await page.keyboard.press('Escape');
    await expect(popover).toHaveCount(0);
    await expect(infoBtn).toBeFocused();

    // 4. Complete Plan Details dialog & semantic inheritance verification on Elite
    await cardByName('Elite').getByRole('button', { name: 'View Complete Plan Details' }).click();
    const detailDialog = page.locator('.pr-detail-dialog');
    await expect(detailDialog).toBeVisible();
    await expect(detailDialog).toContainText('Up to 15 custom sections');
    await expect(detailDialog).toContainText('4 revision rounds');
    await expect(detailDialog).toContainText('90-day bug-fix support');
    await expect(detailDialog).toContainText('50% advance, 50% before launch');
    const eliteTitles = await detailDialog.locator('.pr-detail-item-title strong').allInnerTexts();
    expect(eliteTitles).not.toContain('Single-page website');
    expect(eliteTitles).not.toContain('Up to 8 sections');
    expect(eliteTitles).not.toContain('Up to 12 sections');
    expect(eliteTitles).not.toContain('1 revision round');
    expect(eliteTitles).not.toContain('15-day bug-fix support');
    expect(new Set(eliteTitles).size).toBe(eliteTitles.length);
    await page.waitForTimeout(450);
    await page.screenshot({ path: resolve(screenshotDir, 'light-1440-details.png') });
    await page.keyboard.press('Escape');
    await expect(detailDialog).toHaveCount(0);

    // 5. Plan Comparison for Websites
    await pricing.getByRole('button', { name: 'Compare plans' }).click();
    const compare = pricing.locator('#compare-websites');
    await expect(compare).toBeVisible();
    await expect(compare).toContainText('Up to 15 custom sections');
    await expect(compare).toContainText('90-day bug-fix support');
    await compare.scrollIntoViewIfNeeded();
    await page.waitForTimeout(200);
    await page.screenshot({ path: resolve(screenshotDir, 'light-1440-compare.png') });

    // 6. Switch to Mobile Applications (keyboard + click)
    const webTab = pricing.getByRole('tab', { name: 'Website Development' });
    await webTab.focus();
    await page.keyboard.press('ArrowRight');
    await expect(pricing.getByRole('tab', { name: 'Mobile Applications' })).toHaveAttribute('aria-selected', 'true');
    await expect(pricing.locator('.pr-card.is-recommended h3')).toHaveText(['App Professional']);
    await expect(cardByName('App Starter')).toContainText('₹34,999+');
    await expect(cardByName('App Professional')).toContainText('₹79,999+');
    await expect(cardByName('App Premium')).toContainText('₹1,49,999+');
    await expect(cardByName('App Enterprise')).toContainText('₹2,99,999+');

    // Verify App Enterprise inheritance replaces no-continuous-tracking restriction with Live location tracking
    await cardByName('App Enterprise').getByRole('button', { name: 'View Complete Plan Details' }).click();
    const appEntTitles = await page.locator('.pr-detail-dialog .pr-detail-item-title strong').allInnerTexts();
    expect(appEntTitles).toContain('Live location tracking');
    expect(appEntTitles).not.toContain('Location and maps integration');
    expect(appEntTitles).not.toContain('Up to 10 screens');
    expect(appEntTitles).not.toContain('Up to 20 screens');
    await page.keyboard.press('Escape');

    // 7. Switch to SaaS Products & verify SaaS Growth inheritance
    await pricing.getByRole('tab', { name: 'SaaS Products' }).click();
    await expect(pricing.locator('.pr-card.is-recommended h3')).toHaveText(['SaaS Growth']);
    await expect(cardByName('SaaS Launch')).toContainText('₹79,999+');
    await expect(cardByName('SaaS Growth')).toContainText('₹1,49,999+');
    await expect(cardByName('SaaS Scale')).toContainText('₹3,49,999+');
    await expect(cardByName('SaaS Enterprise')).toContainText('₹5,99,999+');

    await cardByName('SaaS Growth').getByRole('button', { name: 'View Complete Plan Details' }).click();
    const saasGrowthTitles = await page.locator('.pr-detail-dialog .pr-detail-item-title strong').allInnerTexts();
    expect(saasGrowthTitles).toContain('Multi-tenant architecture');
    expect(saasGrowthTitles).toContain('Up to 3 business modules');
    expect(saasGrowthTitles).not.toContain('Single-tenant architecture');
    expect(saasGrowthTitles).not.toContain('One core business module');
    await page.keyboard.press('Escape');

    // 8. Switch to Maintenance Plans & verify monthly hours + MaintenanceGuide + Website Growth override
    await pricing.getByRole('tab', { name: 'Maintenance Plans' }).click();
    await expect(pricing.locator('.pr-card')).toHaveCount(4);
    await expect(cardByName('Website Care')).toContainText('₹999/month');
    await expect(cardByName('Website Growth')).toContainText('₹2,499/month');
    await expect(cardByName('Mobile App Care')).toContainText('₹4,999/month');
    await expect(cardByName('SaaS Product Care')).toContainText('₹9,999/month');
    await expect(pricing.locator('.pr-maint-guide')).toBeVisible();
    await page.waitForTimeout(350);
    await page.screenshot({ path: resolve(screenshotDir, 'light-1440-maintenance.png') });

    await cardByName('Website Growth').getByRole('button', { name: 'View Complete Plan Details' }).click();
    const webGrowthTitles = await page.locator('.pr-detail-dialog .pr-detail-item-title strong').allInnerTexts();
    expect(webGrowthTitles).toContain('Up to 3 hours of changes');
    expect(webGrowthTitles).toContain('Priority support');
    expect(webGrowthTitles).not.toContain('Up to 1 hour of changes');
    expect(webGrowthTitles).not.toContain('Basic technical support');
    await page.keyboard.press('Escape');

    // 9. Additional Services: verify all 22 add-ons, filter chips, and search
    await expect(pricing.locator('.pr-addon-card')).toHaveCount(rawJson.addons.length);
    await pricing.getByRole('button', { name: /AI and automation/i }).click();
    await expect(pricing.locator('.pr-addon-card')).toHaveCount(2);
    await pricing.getByRole('button', { name: /^All \(22\)$/ }).click();
    await pricing.getByRole('searchbox', { name: 'Filter additional services' }).fill('Figma');
    await expect(pricing.locator('.pr-addon-card')).toHaveCount(1);
    await expect(pricing.locator('.pr-addon-card')).toContainText('Custom Figma website design');
    await pricing.getByRole('searchbox', { name: 'Filter additional services' }).fill('');
    await expect(pricing.locator('.pr-addon-card')).toHaveCount(22);

    // 10. FAQ & Commercial Terms (all 10 terms)
    await expect(pricing.locator('.pr-terms-list li')).toHaveCount(rawJson.terms.length);
    const secondFaq = pricing.locator('.pr-faq-trigger').nth(1);
    await secondFaq.click();
    await expect(secondFaq).toHaveAttribute('aria-expanded', 'true');

    // 11. Dark theme toggle visual verification
    await page.getByRole('button', { name: 'Switch to dark theme' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await pricing.getByRole('tab', { name: 'Website Development' }).click();
    await pricing.locator('.pr-grid').scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    await page.screenshot({ path: resolve(screenshotDir, 'dark-1440-websites.png') });
    await pricing.locator('.pr-addons').scrollIntoViewIfNeeded();
    await page.waitForTimeout(200);
    await page.screenshot({ path: resolve(screenshotDir, 'dark-1440-addons.png') });
    await pricing.locator('.pr-bottom-grid').scrollIntoViewIfNeeded();
    await page.waitForTimeout(200);
    await page.screenshot({ path: resolve(screenshotDir, 'dark-1440-faq-terms.png') });

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test('WhatsApp enquiry integration preserves category, package, price and billing type', async ({ page }) => {
    const seen: URL[] = [];
    await page.route('https://wa.me/**', async (route) => {
      seen.push(new URL(route.request().url()));
      await route.fulfill({ contentType: 'text/plain', body: 'Intercepted WhatsApp enquiry' });
    });

    await page.goto('/#pricing');
    const pricing = page.locator('#pricing');
    await pricing.getByRole('tab', { name: 'Maintenance Plans' }).click();
    const saasCare = pricing
      .locator('.pr-card')
      .filter({ has: page.getByRole('heading', { name: 'SaaS Product Care', exact: true }) });
    await saasCare.getByRole('button', { name: 'Get a Free Quote' }).click();

    await page.waitForURL('https://wa.me/**');
    const text = seen[0].searchParams.get('text') || '';
    expect(text).toContain('SaaS Product Care');
    expect(text).toContain('Maintenance Plans');
    expect(text).toContain('₹9,999/month');
    expect(text).toContain('Monthly recurring');
  });

  for (const vp of [
    { name: '1920', width: 1920, height: 1080 },
    { name: '1440', width: 1440, height: 900 },
    { name: '768', width: 768, height: 1024 },
    { name: '390', width: 390, height: 844 },
    { name: '360', width: 360, height: 740 },
  ]) {
    test(`responsive layout fits without overflow at ${vp.name}px`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto('/#pricing');
      await page.evaluate(() => document.fonts.ready);

      const overflowLight = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth
      );
      expect(overflowLight).toBeLessThanOrEqual(0);

      if (vp.width <= 768) {
        await page.locator('#pricing .pr-grid').scrollIntoViewIfNeeded();
        await page.waitForTimeout(200);
        await page.screenshot({ path: resolve(screenshotDir, `light-${vp.name}-pricing.png`) });
      }

      // Open service popover on mobile/tablet and verify no horizontal overflow
      await page.locator('#pricing .pr-info-btn').first().click();
      const overflowPopover = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth
      );
      expect(overflowPopover).toBeLessThanOrEqual(0);
      await page.keyboard.press('Escape');

      // Open comparison table and verify page itself does not overflow
      await page.getByRole('button', { name: 'Compare plans' }).click();
      const overflowCompare = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth
      );
      expect(overflowCompare).toBeLessThanOrEqual(0);

      if (vp.width === 390) {
        await page.getByRole('button', { name: 'Switch to dark theme' }).click();
        await page.locator('#pricing .pr-grid').scrollIntoViewIfNeeded();
        await page.waitForTimeout(200);
        await page.screenshot({ path: resolve(screenshotDir, 'dark-390-pricing.png') });
      }
    });
  }
});
