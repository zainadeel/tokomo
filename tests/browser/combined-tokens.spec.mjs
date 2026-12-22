import { readFileSync } from 'node:fs';
import { test, expect } from '@playwright/test';

const css = name => readFileSync(new URL(`../../dist/${name}.css`, import.meta.url), 'utf8');
const tokens = ['colors', 'dimensions', 'effects'].map(css).join('\n');

async function fixture(page, theme = 'light') {
  await page.setContent(`<!doctype html><html data-theme="${theme}"><head><style>
    ${tokens}
    body { margin: 0; padding: 24px; background: var(--color-background-primary); }
    #box { width: 80px; height: 40px; border-radius: 12px; background: var(--color-background-secondary); }
  </style></head><body><div id="box"></div></body></html>`);
}

function computed(page, property, value) {
  return page.locator('#box').evaluate((el, [property, value]) => {
    el.style.setProperty(property, value);
    return getComputedStyle(el).getPropertyValue(property);
  }, [property, value]);
}

for (const group of ['space', 'offset', 'size', 'radius']) {
  test(`--dimension-${group}-000 works in length math`, async ({ page }) => {
    await fixture(page);
    const token = `var(--dimension-${group}-000)`;
    expect(await computed(page, 'max-width', `calc(500px - calc(${token} * 2))`)).toBe('500px');
    expect(await computed(page, 'max-width', `max(${token}, 12px)`)).toBe('12px');
    expect(await computed(page, 'padding-left', token)).toBe('0px');
  });
}

for (const part of ['shadow', 'highlight', 'elevation']) {
  const token = `var(--effect-${part}-elevated-none)`;

  test(`--effect-${part}-elevated-none keeps the shadows it is combined with`, async ({ page }) => {
    await fixture(page);
    const ring = '0 0 0 1px rgb(255, 0, 0)';
    for (const value of [`${ring}, ${token}`, `${token}, ${ring}`]) {
      expect(await computed(page, 'box-shadow', value)).toContain('rgb(255, 0, 0) 0px 0px 0px 1px');
    }
  });

  test(`--effect-${part}-elevated-none alone looks and animates like none`, async ({ page }) => {
    for (const theme of ['light', 'dark']) {
      await fixture(page, theme);
      await computed(page, 'box-shadow', 'none');
      const expected = await page.screenshot();
      await computed(page, 'box-shadow', token);
      expect((await page.screenshot()).equals(expected), `${theme} pixels`).toBe(true);
    }

    // A layer that is outer on one side and inset on the other snaps instead of fading.
    const [fromNone, fromToken] = await page.locator('#box').evaluate((el, [token, target]) =>
      ['none', token].map(from => {
        const animation = el.animate([{ boxShadow: from }, { boxShadow: target }], 1000);
        animation.pause();
        animation.currentTime = 250;
        const { boxShadow } = getComputedStyle(el);
        animation.cancel();
        return boxShadow;
      }), [token, `var(--effect-${part}-elevated-sm)`]);
    expect(fromToken).toBe(fromNone);
  });
}
