/** Diagrams keep their authored size, stay contained and never make the page scroll sideways. */
import { expect, test } from '@playwright/test';

const CASES = [
  { path: '/#/learn/cache/visualize', title: 'Cache aside' },
  { path: '/#/learn/approach/visualize', title: 'How to approach a design question' },
  { path: '/#/practice/pastebin/visualize', title: 'Pastebin at scale' },
  { path: '/#/object/hash_table/visualize', title: 'From key to bucket' },
];

for (const viewport of [
  { width: 1280, height: 800 },
  { width: 560, height: 800 },
]) {
  for (const item of CASES) {
    test(`${item.path} is centred at ${viewport.width}px`, async ({ page }) => {
      await page.setViewportSize(viewport);
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto(item.path);
      const svg = page
        .locator('svg')
        .filter({ has: page.locator('title', { hasText: item.title }) });
      await expect(svg).toBeVisible();
      const geometry = await svg.evaluate((node) => {
        const box = node as unknown as SVGSVGElement;
        const scroller = node.parentElement;
        if (!scroller) throw new Error('diagram has no scroller');
        const authored = box.viewBox.baseVal.width;
        const rect = box.getBoundingClientRect();
        return {
          authored,
          rendered: rect.width,
          centred: Math.abs(
            scroller.scrollLeft - (scroller.scrollWidth - scroller.clientWidth) / 2,
          ),
          pageOverflow: document.documentElement.scrollWidth - window.innerWidth,
        };
      });
      expect(geometry.rendered).toBeGreaterThanOrEqual(geometry.authored - 1);
      expect(geometry.centred).toBeLessThanOrEqual(2);
      expect(geometry.pageOverflow).toBeLessThanOrEqual(0);
    });
  }
}

test('diagram nodes stay disjoint and inside the SVG canvas', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#/learn/cache/visualize');
  const svg = page
    .locator('svg')
    .filter({ has: page.locator('title', { hasText: 'Cache aside' }) });
  const boxes = await svg.locator('.nodes rect').evaluateAll((nodes) =>
    nodes.map((node) => {
      const box = node as unknown as SVGRectElement;
      return {
        x: box.x.baseVal.value,
        y: box.y.baseVal.value,
        width: box.width.baseVal.value,
        height: box.height.baseVal.value,
      };
    }),
  );
  expect(boxes.length).toBeGreaterThan(0);
  for (let index = 0; index < boxes.length; index += 1) {
    const a = boxes[index];
    if (!a) continue;
    expect(a.x).toBeGreaterThanOrEqual(0);
    expect(a.y).toBeGreaterThanOrEqual(0);
    for (const b of boxes.slice(index + 1)) {
      const overlaps =
        a.x < b.x + b.width && a.x + a.width > b.x && a.y < b.y + b.height && a.y + a.height > b.y;
      expect(overlaps).toBe(false);
    }
  }
});

test('motion tokens disappear under reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#/practice/pastebin/visualize');
  await expect(page.locator('.tokens')).toHaveCount(0);
});
