import { expect, test } from "@playwright/test";

/** Layout regressions found in the December 22, 2026 design review. */

for (const width of [280, 320, 390]) {
  test(`reviews and contact pages stay inside a ${width}px screen`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    for (const path of ["/patient-testimonials/", "/contact-waikiki-dental/"]) {
      await page.goto(path);
      const outside = await page.locator("main :is(h1, h2, h3, p, span, a, button)").evaluateAll((nodes) =>
        nodes
          .filter((node) => !node.closest("[aria-hidden=true], .sr-only, .overflow-x-auto"))
          .filter((node) => {
            const box = node.getBoundingClientRect();
            return box.width > 1 && (box.left < -1 || box.right > innerWidth + 1);
          })
          .map((node) => node.textContent),
      );
      expect(outside, path).toEqual([]);
    }
  });
}

for (const [width, height] of [[667, 375], [844, 390], [320, 568]]) {
  test(`every phone menu link is visible at ${width}x${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await page.getByRole("button", { name: "Open navigation" }).click();
    const links = page.getByRole("navigation", { name: "Mobile" }).getByRole("link");
    await expect(links).toHaveCount(7);
    for (const link of await links.all()) await expect(link).toBeInViewport({ ratio: 1 });
  });
}

test("comparison tables keep their caption on screen and scroll from the keyboard", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto("/guides/iv-sedation-vs-oral-sedation-roseville/");
  const table = page.getByRole("region", { name: "Monitored IV sedation vs. adult oral conscious sedation" });
  const caption = await table.locator("caption > span").boundingBox();
  expect(caption!.x + caption!.width).toBeLessThanOrEqual(375);
  await table.focus();
  await page.keyboard.press("ArrowRight");
  await expect.poll(() => table.evaluate((node) => node.scrollLeft)).toBeGreaterThan(0);
});

test("the contact form lines up name and email", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/contact-waikiki-dental/");
  const form = page.getByRole("form", { name: "Contact Waikiki Dental" });
  const name = await form.getByLabel("Full name").boundingBox();
  const email = await form.getByLabel(/^Email \(optional\)/).boundingBox();
  expect(Math.abs(name!.y - email!.y)).toBeLessThan(1);
  expect(Math.abs(name!.height - email!.height)).toBeLessThan(1);
});
