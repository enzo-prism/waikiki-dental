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

/* Regressions found in the December 24, 2026 design review. */

test("contact form errors sit next to the field to fix", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto("/contact-waikiki-dental/");
  const form = page.getByRole("form", { name: "Contact Waikiki Dental" });
  const send = form.getByRole("button", { name: "Send message" });

  // The same error twice must bring the visitor back both times.
  for (let attempt = 0; attempt < 2; attempt += 1) {
    await send.click();
    await expect(form.getByRole("alert")).toHaveText("Please choose what this is about.");
    await expect(form.getByRole("alert")).toBeInViewport({ ratio: 1 });
    await expect(form.getByRole("radio", { name: /General question/ })).toBeFocused();
  }

  await form.getByText("General question").click();
  await form.getByLabel("Message").fill("When do you open?");
  await form.getByText("Email", { exact: true }).first().click();
  await send.click();
  const name = form.getByLabel("Full name");
  await expect(name).toBeFocused();
  const field = await name.boundingBox();
  const message = await form.getByRole("alert").boundingBox();
  expect(message!.y - (field!.y + field!.height)).toBeGreaterThanOrEqual(0);
  expect(message!.y - (field!.y + field!.height)).toBeLessThan(24);
  // Text fields have one focus ring, not a second box around the label.
  expect(await name.evaluate((node) => getComputedStyle(node.closest("label")!).outlineStyle)).toBe("none");
});

test("words and phone numbers never break in the middle", async ({ page }) => {
  const paths = [
    "/",
    "/iv-sedation/",
    "/patient-testimonials/",
    "/guides/temporary-crown-fell-off-what-to-do/", "/guides/broken-bracket-or-poking-wire/", "/veneers/",
    "/tools/dental-emergency-checker/",
  ];
  for (const path of paths) {
    await page.goto(path);
    // 1024px is a tablet turned sideways, where the footer hours once broke.
    for (const width of [320, 390, 768, 1024, 1280]) {
      await page.setViewportSize({ width, height: 800 });
      const broken = await page.evaluate(() => {
        const found: string[] = [];
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        const range = document.createRange();
        for (let node = walker.nextNode(); node; node = walker.nextNode()) {
          const parent = node.parentElement;
          if (!parent?.checkVisibility() || parent.closest("script, style, .sr-only, [aria-hidden=true]")) continue;
          for (const match of node.textContent!.matchAll(/\(916\) 772-6248|[A-Za-z0-9’']{3,}/g)) {
            range.setStart(node, match.index);
            range.setEnd(node, match.index + match[0].length);
            const boxes = [...range.getClientRects()].filter((box) => box.width > 1);
            if (boxes.some((box) => box.top > boxes[0].bottom - 3)) found.push(match[0]);
          }
        }
        return found;
      });
      expect(broken, `${path} at ${width}px`).toEqual([]);
    }
  }
});

test("printed pages use dark text and drop the fixed phone bar", async ({ page }) => {
  await page.setViewportSize({ width: 794, height: 1123 });
  await page.goto("/iv-sedation/");
  await page.emulateMedia({ media: "print" });
  await expect(page.getByRole("region", { name: "Quick contact" })).toBeHidden();
  await expect(page.getByRole("heading", { level: 1 })).toHaveCSS("color", "rgb(20, 36, 61)");
  await expect(page.getByRole("contentinfo").getByRole("link", { name: "Reviews" })).toHaveCSS("color", "rgb(20, 36, 61)");
});
