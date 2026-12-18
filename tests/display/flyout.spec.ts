// Affected-spec coverage for scoped visual-regression runs in CI.
// See .scripts/js/affected-visual-specs
// @covers src/components/Flyout
import { test as it, expect } from '@playwright/test';
import { getStoryUrl } from '../utils';

const { describe, use } = it;

// The flyout content is a Radix dialog (`role="dialog"`).
const dialogLocator = 'role=dialog';

// The open animation (width) runs for 500ms; wait for it to settle before
// screenshotting.
const settleMs = 800;

const stories = [
  { id: 'display-flyout--open-default', name: 'open-default' },
  { id: 'display-flyout--inline-type', name: 'inline-type' },
  { id: 'display-flyout--align-start', name: 'align-start' },
  { id: 'display-flyout--no-shadow', name: 'no-shadow' },
  { id: 'display-flyout--size-narrow', name: 'size-narrow' },
  { id: 'display-flyout--size-wide', name: 'size-wide' },
  { id: 'display-flyout--size-widest', name: 'size-widest' },
  { id: 'display-flyout--body-align-top', name: 'body-align-top' },
] as const;

describe('Flyout Visual Regression', () => {
  describe('Light Theme (Storybook Global)', () => {
    for (const { id, name } of stories) {
      it(`${name} matches snapshot`, async ({ page }) => {
        await page.goto(getStoryUrl(id, 'light'), {
          waitUntil: 'networkidle',
        });
        const dialog = page.locator(dialogLocator).first();
        await expect(dialog).toBeVisible({ timeout: 10000 });
        await page.waitForTimeout(settleMs);
        await expect(dialog).toHaveScreenshot(`flyout-${name}-light.png`, {
          maxDiffPixels: 100,
        });
      });
    }
  });

  describe('Dark Theme (System prefers-color-scheme)', () => {
    use({ colorScheme: 'dark' });

    for (const { id, name } of stories) {
      it(`${name} matches snapshot`, async ({ page }) => {
        await page.goto(getStoryUrl(id), {
          waitUntil: 'networkidle',
        });
        const dialog = page.locator(dialogLocator).first();
        await expect(dialog).toBeVisible({ timeout: 10000 });
        await page.waitForTimeout(settleMs);
        await expect(dialog).toHaveScreenshot(`flyout-${name}-dark.png`, {
          maxDiffPixels: 100,
        });
      });
    }
  });

  describe('Small screens', () => {
    use({ viewport: { width: 1000, height: 800 } });

    it('stays expanded while the content has the active class', async ({ page }) => {
      await page.goto(getStoryUrl('display-flyout--align-start', 'light'), {
        waitUntil: 'networkidle',
      });
      const dialog = page.getByRole('dialog').first();
      await expect(dialog).toBeVisible({ timeout: 10000 });
      // Without hover or focus inside, only a 50px strip of the content shows.
      await page.mouse.move(990, 400);
      await dialog.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
      await expect.poll(async () => (await dialog.boundingBox())?.x).toBeLessThan(-100);

      await dialog.evaluate(el => el.classList.add('active'));
      await expect.poll(async () => (await dialog.boundingBox())?.x).toBe(0);
    });
  });

  describe('Accessibility', () => {
    it('exposes a dialog role with an accessible title', async ({ page }) => {
      await page.goto(getStoryUrl('display-flyout--open-default', 'light'), {
        waitUntil: 'networkidle',
      });
      const dialog = page.getByRole('dialog').first();
      await expect(dialog).toBeVisible({ timeout: 10000 });
      await expect(page.getByText('Title').first()).toBeVisible();
    });

    it('renders a header close button', async ({ page }) => {
      await page.goto(getStoryUrl('display-flyout--open-default', 'light'), {
        waitUntil: 'networkidle',
      });
      const dialog = page.getByRole('dialog').first();
      await expect(dialog).toBeVisible({ timeout: 10000 });
      await expect(page.getByTestId('flyout-header-close-btn').first()).toBeVisible();
    });

    // An element screenshot crops an outline drawn outside the button, so the
    // ring is asserted through its computed style.
    it('shows a focus ring on the header close button on keyboard focus', async ({
      page,
    }) => {
      await page.goto(getStoryUrl('display-flyout--open-default', 'light'), {
        waitUntil: 'networkidle',
      });
      const dialog = page.getByRole('dialog').first();
      await expect(dialog).toBeVisible({ timeout: 10000 });
      const close = page.getByTestId('flyout-header-close-btn').first();
      // Focus opens on the close button. While the open animation runs, the narrow body
      // overflows and Chromium makes it a Tab stop, so wait for the animation to end.
      // Then three Tabs pass Cancel and Test Primary, and the trap wraps back to close.
      await dialog.evaluate(async el => {
        await Promise.all(el.getAnimations().map(a => a.finished));
      });
      await page.keyboard.press('Tab');
      await page.keyboard.press('Tab');
      await page.keyboard.press('Tab');
      await expect(close).toBeFocused();
      await expect(close).toHaveCSS('outline-style', 'solid');
    });
  });
});
