// Affected-spec coverage for scoped visual-regression runs in CI.
// See .scripts/js/affected-visual-specs
// @covers src/components/Alert
import { test as it, expect } from '@playwright/test';
import { getStoryUrl } from '../utils';

const { describe, use } = it;

const alertLocator = '[data-testid="click-alert"]';

const goto = async (
  page: import('@playwright/test').Page,
  story: string,
  theme?: 'light'
) => {
  await page.goto(getStoryUrl(story, theme), { waitUntil: 'networkidle' });
};

const alert = (page: import('@playwright/test').Page) =>
  page.locator(alertLocator).first();

type Case = { id: string; story: string; expand?: 'click' | 'story' };

const expandAlert = async (
  page: import('@playwright/test').Page,
  mode: 'click' | 'story'
) => {
  const toggle = page.getByTestId('click-alert-toggle');
  await expect(toggle).toBeVisible({ timeout: 10000 });
  if (mode === 'click') {
    await toggle.click();
  }
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
};

const cases: Case[] = [
  { id: 'state-neutral', story: 'display-alert--state-neutral' },
  { id: 'state-success', story: 'display-alert--state-success' },
  { id: 'state-warning', story: 'display-alert--state-warning' },
  { id: 'state-danger', story: 'display-alert--state-danger' },
  { id: 'state-info', story: 'display-alert--state-info' },
  { id: 'size-small', story: 'display-alert--size-small' },
  { id: 'size-medium', story: 'display-alert--size-medium' },
  { id: 'banner-small', story: 'display-alert--banner-small' },
  { id: 'banner-medium', story: 'display-alert--banner-medium' },
  { id: 'no-icon', story: 'display-alert--no-icon' },
  { id: 'custom-icon', story: 'display-alert--custom-icon' },
  { id: 'dismissible', story: 'display-alert--dismissible' },
  { id: 'dismissible-banner', story: 'display-alert--dismissible-banner' },
  { id: 'title-with-link', story: 'display-alert--title-with-link' },
  { id: 'single-line-text', story: 'display-alert--single-line-text' },
  { id: 'collapsed-newlines', story: 'display-alert--collapsed-newlines' },
  { id: 'multiline-text', story: 'display-alert--multiline-text' },
  { id: 'long-unbroken-token', story: 'display-alert--long-unbroken-token' },
  {
    id: 'collapsed-signatures-error',
    story: 'display-alert--collapsed-signatures-error',
  },
  {
    id: 'preserved-signatures-error',
    story: 'display-alert--preserved-signatures-error',
  },
  { id: 'max-height-fits', story: 'display-alert--max-height-fits' },
  { id: 'max-height-collapsed', story: 'display-alert--max-height-overflow' },
  {
    id: 'max-height-expanded',
    story: 'display-alert--max-height-bounded',
    expand: 'click',
  },
  {
    id: 'max-height-expanded-danger',
    story: 'display-alert--max-height-expanded',
    expand: 'story',
  },
  { id: 'max-height-with-link', story: 'display-alert--max-height-with-link' },
  { id: 'max-height-focus-visible', story: 'display-alert--max-height-focus-visible' },
  { id: 'max-height-on-background', story: 'display-alert--max-height-on-background' },
];

describe('Alert Visual Regression', () => {
  describe('Light Theme (Storybook Global)', () => {
    for (const { id, story, expand } of cases) {
      it(`${id} matches snapshot`, async ({ page }) => {
        await goto(page, story, 'light');
        const node = alert(page);
        await expect(node).toBeVisible({ timeout: 10000 });
        if (expand) {
          await expandAlert(page, expand);
        }
        await expect(node).toHaveScreenshot(`alert-${id}-light.png`, {
          maxDiffPixels: 100,
        });
      });
    }

    it('grows past the collapsed height and scrolls inside the container', async ({
      page,
    }) => {
      await goto(page, 'display-alert--max-height-bounded', 'light');
      const node = alert(page);
      await expect(node).toBeVisible({ timeout: 10000 });
      const bounds = page.getByTestId('alert-bounds');
      const collapsedHeight = (await node.boundingBox())?.height ?? 0;
      const toggle = page.getByTestId('click-alert-toggle');
      await expect(toggle).toHaveAttribute('aria-expanded', 'false');

      await toggle.click();
      await expect(toggle).toHaveAttribute('aria-expanded', 'true');

      const expandedHeight = (await node.boundingBox())?.height ?? 0;
      const boundsHeight = (await bounds.boundingBox())?.height ?? 0;
      expect(expandedHeight).toBeGreaterThan(collapsedHeight);
      expect(expandedHeight).toBeCloseTo(boundsHeight, 0);

      const region = page.getByRole('region', { name: 'Query failed' });
      const scroll = await region.evaluate(element => {
        const root = element.closest('[data-testid="click-alert"]');
        const rootBox = root?.getBoundingClientRect();
        const regionBox = element.getBoundingClientRect();
        return {
          scrollHeight: element.scrollHeight,
          clientHeight: element.clientHeight,
          overflowY: getComputedStyle(element).overflowY,
          rightGap: (rootBox?.right ?? 0) - regionBox.right,
        };
      });
      expect(scroll.scrollHeight).toBeGreaterThan(scroll.clientHeight);
      expect(scroll.overflowY).toBe('auto');
      // The scrollbar sits at the alert edge, inside the text padding.
      expect(scroll.rightGap).toBeLessThan(40);

      await region.evaluate(element => {
        element.scrollTop = element.scrollHeight;
      });
      await expect
        .poll(() => region.evaluate(element => element.scrollTop))
        .toBeGreaterThan(0);

      await toggle.click();
      await expect(toggle).toHaveAttribute('aria-expanded', 'false');
      const collapsedAgain = (await node.boundingBox())?.height ?? 0;
      expect(collapsedAgain).toBeLessThan(expandedHeight);
    });

    it('keeps Show less mounted with focus when expanded text fits an unbounded parent', async ({
      page,
    }) => {
      await goto(page, 'display-alert--max-height-overflow', 'light');
      const node = alert(page);
      await expect(node).toBeVisible({ timeout: 10000 });
      const collapsedHeight = (await node.boundingBox())?.height ?? 0;

      await page.locator('body').click();
      await page.keyboard.press('Tab');
      const toggle = page.getByRole('button', { name: 'Show more' });
      await expect(toggle).toBeFocused();

      await page.keyboard.press('Enter');
      const collapseButton = page.getByRole('button', { name: 'Show less' });
      await expect(collapseButton).toBeVisible();
      await expect(collapseButton).toHaveAttribute('aria-expanded', 'true');
      await expect(collapseButton).toBeFocused();

      const expandedHeight = (await node.boundingBox())?.height ?? 0;
      expect(expandedHeight).toBeGreaterThan(collapsedHeight);

      await page.keyboard.press('Space');
      const expandButton = page.getByRole('button', { name: 'Show more' });
      await expect(expandButton).toBeVisible();
      await expect(expandButton).toHaveAttribute('aria-expanded', 'false');
      await expect(expandButton).toBeFocused();

      const collapsedAgain = (await node.boundingBox())?.height ?? 0;
      expect(collapsedAgain).toBeCloseTo(collapsedHeight, 0);
    });

    it('removes the fade mask and shows a focus outline on the focused scroll region', async ({
      page,
    }) => {
      await goto(page, 'display-alert--max-height-bounded', 'light');
      await expect(alert(page)).toBeVisible({ timeout: 10000 });

      await page.locator('body').click();
      await page.keyboard.press('Tab');
      await page.keyboard.press('Enter');
      await page.keyboard.press('Shift+Tab');

      const region = page.getByRole('region', { name: 'Query failed' });
      await expect(region).toBeFocused();

      const focusStyles = await region.evaluate(element => {
        const computed = getComputedStyle(element);
        return {
          maskImage: computed.maskImage,
          outlineStyle: computed.outlineStyle,
          outlineWidth: computed.outlineWidth,
        };
      });
      expect(focusStyles.maskImage).toBe('none');
      expect(focusStyles.outlineStyle).toBe('solid');
      expect(focusStyles.outlineWidth).toBe('2px');
    });

    it('enforces a usable lower bound on collapsed maxHeight', async ({ page }) => {
      await page.goto(
        `${getStoryUrl('display-alert--max-height-overflow', 'light')}&args=maxHeight:20px`,
        { waitUntil: 'networkidle' }
      );
      const smallAlert = alert(page);
      await expect(smallAlert).toBeVisible({ timeout: 10000 });
      const smallToggle = page.getByRole('button', { name: 'Show more' });
      await expect(smallToggle).toBeVisible();

      const smallBox = await smallAlert.boundingBox();
      const smallToggleBox = await smallToggle.boundingBox();
      expect(smallBox?.height ?? 0).toBeCloseTo(96, 0);
      expect(
        (smallToggleBox?.y ?? 0) + (smallToggleBox?.height ?? 0)
      ).toBeLessThanOrEqual((smallBox?.y ?? 0) + (smallBox?.height ?? 0));

      await page.goto(
        `${getStoryUrl('display-alert--max-height-overflow', 'light')}&args=maxHeight:20px;size:medium`,
        { waitUntil: 'networkidle' }
      );
      const mediumAlert = alert(page);
      await expect(mediumAlert).toBeVisible({ timeout: 10000 });
      const mediumToggle = page.getByRole('button', { name: 'Show more' });
      await expect(mediumToggle).toBeVisible();

      const mediumBox = await mediumAlert.boundingBox();
      const mediumToggleBox = await mediumToggle.boundingBox();
      expect(mediumBox?.height ?? 0).toBeCloseTo(112, 0);
      expect(
        (mediumToggleBox?.y ?? 0) + (mediumToggleBox?.height ?? 0)
      ).toBeLessThanOrEqual((mediumBox?.y ?? 0) + (mediumBox?.height ?? 0));
    });

    describe('Dismissible behavior', () => {
      it('dismiss button exposes aria-label', async ({ page }) => {
        await goto(page, 'display-alert--dismissible', 'light');
        const closeButton = page.getByLabel('close').first();
        await expect(closeButton).toBeVisible({ timeout: 10000 });
      });

      it('dismissing hides the alert', async ({ page }) => {
        await goto(page, 'display-alert--dismissible', 'light');
        const node = alert(page);
        await expect(node).toBeVisible({ timeout: 10000 });
        await page.getByTestId('click-alert-dismiss-button').click();
        await expect(node).toBeHidden({ timeout: 10000 });
      });
    });
  });

  describe('Dark Theme (System prefers-color-scheme)', () => {
    use({ colorScheme: 'dark' });

    for (const { id, story, expand } of cases) {
      it(`${id} matches snapshot`, async ({ page }) => {
        await goto(page, story);
        const node = alert(page);
        await expect(node).toBeVisible({ timeout: 10000 });
        if (expand) {
          await expandAlert(page, expand);
        }
        await expect(node).toHaveScreenshot(`alert-${id}-dark.png`, {
          maxDiffPixels: 100,
        });
      });
    }
  });
});
