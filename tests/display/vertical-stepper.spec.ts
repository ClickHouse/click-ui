// Affected-spec coverage for scoped visual-regression runs in CI.
// See .scripts/js/affected-visual-specs
// @covers src/components/VerticalStepper
import { test as it, expect, type Locator, type Page } from '@playwright/test';
import { getStoryUrl } from '../utils';

const { describe } = it;

const harness = '[data-testid="vertical-stepper-harness"]';

const variants = [
  { story: 'numbered', name: 'numbered' },
  { story: 'bulleted', name: 'bulleted' },
  { story: 'numbered-expanded', name: 'numbered-expanded' },
  { story: 'bulleted-expanded', name: 'bulleted-expanded' },
] as const;

const themes = ['light', 'dark'] as const;

describe('VerticalStepper Visual Regression', () => {
  for (const theme of themes) {
    describe(`${theme} theme`, () => {
      for (const { story, name } of variants) {
        it(`${name} matches snapshot`, async ({ page }) => {
          await page.goto(getStoryUrl(`display-verticalstepper--${story}`, theme), {
            waitUntil: 'networkidle',
          });
          const region = page.locator(harness);
          await expect(region).toBeVisible({ timeout: 10000 });
          await expect(region).toHaveScreenshot(`vertical-stepper-${name}-${theme}.png`, {
            maxDiffPixels: 100,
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

  describe('Small size', () => {
    const smallStories = ['numbered-small', 'bulleted-small'] as const;

    const openStory = async (page: Page, story: string) => {
      await page.goto(getStoryUrl(`display-verticalstepper--${story}`, 'light'), {
        waitUntil: 'networkidle',
      });
    };

    const box = async (locator: Locator) => {
      const result = await locator.boundingBox();
      expect(result).not.toBeNull();
      return result!;
    };

    // The connector is a ::before pseudo-element, which has no box of its own to measure.
    const connectorOf = (page: Page, stepLabel: string) =>
      page.getByRole('button', { name: new RegExp(`${stepLabel}$`) }).evaluate(header => {
        const style = getComputedStyle(header.parentElement!, '::before');
        return { left: parseFloat(style.left), width: parseFloat(style.width) };
      });

    for (const story of smallStories) {
      it(`${story}: step titles are 14px semibold on 21px lines`, async ({ page }) => {
        await openStory(page, story);
        const title = page.getByText('Label 2', { exact: true });
        await expect(title).toHaveCSS('font-size', '14px');
        await expect(title).toHaveCSS('font-weight', '600');
        await expect(title).toHaveCSS('line-height', '21px');
      });

      it(`${story}: steps are 12px apart`, async ({ page }) => {
        await openStory(page, story);
        const first = await box(page.getByRole('button', { name: /Label 1$/ }));
        const second = await box(page.getByRole('button', { name: /Label 2$/ }));
        const secondContent = await box(page.getByText(/^Text Value 2/));
        const third = await box(page.getByRole('button', { name: /Label 3$/ }));
        expect(second.y).toBeCloseTo(first.y + first.height + 12, 0);
        expect(third.y).toBeCloseTo(secondContent.y + secondContent.height + 12, 0);
      });

      it(`${story}: content starts 4px below its title`, async ({ page }) => {
        await openStory(page, story);
        const header = await box(page.getByRole('button', { name: /Label 2$/ }));
        const content = await box(page.getByText(/^Text Value 2/));
        expect(content.y).toBeCloseTo(header.y + header.height + 4, 0);
      });
    }

    it('bulleted-small: content lines up with its title', async ({ page }) => {
      await openStory(page, 'bulleted-small');
      const label = await box(page.getByText('Label 2', { exact: true }));
      const content = await box(page.getByText(/^Text Value 2/));
      expect(content.x).toBeCloseTo(label.x, 0);
    });

    it('bulleted-small: the title starts after a 16px dot and a 16px gap', async ({
      page,
    }) => {
      await openStory(page, 'bulleted-small');
      const header = await box(page.getByRole('button', { name: /Label 2$/ }));
      const label = await box(page.getByText('Label 2', { exact: true }));
      expect(label.x - header.x).toBeCloseTo(32, 0);
    });

    it('numbered-small: the connector is 2px wide and centred under the 28px dot', async ({
      page,
    }) => {
      await openStory(page, 'numbered-small');
      const connector = await connectorOf(page, 'Label 2');
      expect(connector.width).toBeCloseTo(2, 1);
      expect(connector.left + connector.width / 2).toBeCloseTo(14, 1);
    });

    it('bulleted-small: the connector is 2px wide and centred under the 16px dot', async ({
      page,
    }) => {
      await openStory(page, 'bulleted-small');
      const connector = await connectorOf(page, 'Label 2');
      expect(connector.width).toBeCloseTo(2, 1);
      expect(connector.left + connector.width / 2).toBeCloseTo(8, 1);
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
