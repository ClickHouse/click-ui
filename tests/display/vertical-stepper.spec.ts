// Affected-spec coverage for scoped visual-regression runs in CI.
// See .scripts/js/affected-visual-specs
// @covers src/components/VerticalStepper
import { test as it, expect } from '@playwright/test';
import { getStoryUrl } from '../utils';

const { describe } = it;

const harness = '[data-testid="vertical-stepper-harness"]';

const variants: ReadonlyArray<{ story: string; name: string; maxDiffPixels?: number }> = [
  { story: 'numbered', name: 'numbered' },
  { story: 'bulleted', name: 'bulleted' },
  { story: 'numbered-expanded', name: 'numbered-expanded' },
  { story: 'bulleted-expanded', name: 'bulleted-expanded' },
  // The sm connector width differs from md's by fewer than 100 pixels, so these allow none.
  { story: 'numbered-small', name: 'numbered-small', maxDiffPixels: 0 },
  { story: 'bulleted-small', name: 'bulleted-small', maxDiffPixels: 0 },
];

const themes = ['light', 'dark'] as const;

describe('VerticalStepper Visual Regression', () => {
  for (const theme of themes) {
    describe(`${theme} theme`, () => {
      for (const { story, name, maxDiffPixels = 100 } of variants) {
        it(`${name} matches snapshot`, async ({ page }) => {
          await page.goto(getStoryUrl(`display-verticalstepper--${story}`, theme), {
            waitUntil: 'networkidle',
          });
          const region = page.locator(harness);
          await expect(region).toBeVisible({ timeout: 10000 });
          await expect(region).toHaveScreenshot(`vertical-stepper-${name}-${theme}.png`, {
            maxDiffPixels,
          });
        });
      }
    });
  }

  describe('Interactive States', () => {
    for (const theme of themes) {
      describe(`${theme} theme`, () => {
        it('complete step hover matches snapshot', async ({ page }) => {
          await page.goto(getStoryUrl('display-verticalstepper--numbered', theme), {
            waitUntil: 'networkidle',
          });
          const region = page.locator(harness);
          await expect(region).toBeVisible({ timeout: 10000 });
          // The second step ("Label 2") is complete → clickable (cursor: pointer).
          const completeStep = page.getByRole('button').nth(1);
          await completeStep.hover();
          await page.waitForTimeout(100);
          await expect(region).toHaveScreenshot(`vertical-stepper-hover-${theme}.png`, {
            maxDiffPixels: 100,
          });
        });

        it('complete step focus matches snapshot', async ({ page }) => {
          await page.goto(getStoryUrl('display-verticalstepper--numbered', theme), {
            waitUntil: 'networkidle',
          });
          const region = page.locator(harness);
          await expect(region).toBeVisible({ timeout: 10000 });
          // First step ("Label 1") is complete and rendered first, so the first
          // Tab from page content lands on it.
          await page.locator('body').click();
          await page.keyboard.press('Tab');
          const firstStep = page.getByRole('button').first();
          await expect(firstStep).toBeFocused();
          await page.waitForTimeout(100);
          await expect(region).toHaveScreenshot(`vertical-stepper-focus-${theme}.png`, {
            maxDiffPixels: 100,
          });
        });
      });
    }
  });

  describe('Pointer affordance', () => {
    it('an enabled step shows a pointer cursor', async ({ page }) => {
      await page.goto(getStoryUrl('display-verticalstepper--numbered', 'light'), {
        waitUntil: 'networkidle',
      });
      await expect(page.getByRole('button', { name: 'Label 2' })).toHaveCSS(
        'cursor',
        'pointer'
      );
      await expect(page.getByRole('button', { name: 'Label 3' })).toHaveCSS(
        'cursor',
        'pointer'
      );
    });

    it('a disabled step shows a not-allowed cursor', async ({ page }) => {
      await page.goto(getStoryUrl('display-verticalstepper--numbered', 'light'), {
        waitUntil: 'networkidle',
      });
      await expect(page.getByRole('button', { name: 'Label 4' })).toHaveCSS(
        'cursor',
        'not-allowed'
      );
    });

    it('a step without onClick keeps the default cursor', async ({ page }) => {
      await page.goto(getStoryUrl('display-verticalstepper--non-interactive', 'light'), {
        waitUntil: 'networkidle',
      });
      await expect(page.getByText('Label 1')).toHaveCSS('cursor', 'auto');
    });

    it('a step without onClick shows its label in line with its content', async ({
      page,
    }) => {
      await page.goto(getStoryUrl('display-verticalstepper--non-interactive', 'light'), {
        waitUntil: 'networkidle',
      });
      const label = await page.getByText('Label 2').boundingBox();
      const content = await page
        .getByText('Steps without onClick render as plain text.')
        .boundingBox();
      expect(label).not.toBeNull();
      expect(content).not.toBeNull();
      expect(label!.x).toBeCloseTo(content!.x, 0);
    });

    it('a wrapped label stays in line with its content', async ({ page }) => {
      await page.goto(getStoryUrl('display-verticalstepper--wrapped-label', 'light'), {
        waitUntil: 'networkidle',
      });
      const label = await page
        .getByText('Choose the tables you want to replicate')
        .boundingBox();
      const content = await page.getByText('Text Value 2').boundingBox();
      expect(label).not.toBeNull();
      expect(content).not.toBeNull();
      expect(label!.height).toBeGreaterThan(content!.height * 1.5);
      expect(label!.x).toBeCloseTo(content!.x, 0);
    });

    it('a wrapped label is start-aligned', async ({ page }) => {
      await page.goto(getStoryUrl('display-verticalstepper--wrapped-label', 'light'), {
        waitUntil: 'networkidle',
      });
      await expect(page.getByText('Choose the tables you want to replicate')).toHaveCSS(
        'text-align',
        'start'
      );
    });

    it('a step button ends where its label ends', async ({ page }) => {
      await page.goto(getStoryUrl('display-verticalstepper--numbered', 'light'), {
        waitUntil: 'networkidle',
      });
      const button = await page.getByRole('button', { name: 'Label 1' }).boundingBox();
      const label = await page.getByText('Label 1').boundingBox();
      expect(button).not.toBeNull();
      expect(label).not.toBeNull();
      expect(button!.x + button!.width).toBeCloseTo(label!.x + label!.width, 0);
    });
  });

  describe('Accessibility', () => {
    it('disables incomplete steps and keeps complete steps clickable', async ({
      page,
    }) => {
      await page.goto(getStoryUrl('display-verticalstepper--numbered', 'light'), {
        waitUntil: 'networkidle',
      });
      const buttons = page.getByRole('button');
      await expect(buttons.first()).toBeVisible({ timeout: 10000 });
      // Label 1 + Label 2 are complete → enabled; Label 4 is incomplete → disabled.
      await expect(buttons.nth(0)).toBeEnabled();
      await expect(buttons.nth(1)).toBeEnabled();
      await expect(buttons.nth(3)).toBeDisabled();
    });
  });
});
