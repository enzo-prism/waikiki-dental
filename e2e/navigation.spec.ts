import { expect, test } from "@playwright/test";

test("Services supports first click, short screens, and keyboard dismissal", async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 350 });
  await page.goto("/iv-sedation/");
  const toggle = page.getByRole("button", { name: "Browse services" });
  const panel = page.locator("#services-menu");
  await toggle.hover();
  await expect(panel).toBeVisible();
  await toggle.click();
  await expect(panel).toBeVisible();
  await toggle.click();
  await expect(panel).toBeHidden();
  await toggle.focus();
  await page.keyboard.press("Enter");
  await expect(panel.getByRole("link").first()).toBeFocused();
  await expect(panel.locator('a[aria-current="page"]')).toHaveAttribute("href", "/iv-sedation/");
  const bounds = await panel.boundingBox();
  expect(bounds!.x).toBeGreaterThanOrEqual(0);
  expect(bounds!.x + bounds!.width).toBeLessThanOrEqual(1024);
  expect(bounds!.y + bounds!.height).toBeLessThanOrEqual(350);
  const last = panel.getByRole("link").last();
  await last.focus();
  await expect(last).toBeInViewport();
  await page.keyboard.press("Escape");
  await expect(panel).toBeHidden();
  await expect(toggle).toBeFocused();
});

test.describe("touch navigation", () => {
  test.use({ hasTouch: true });
  test("a landscape tablet can open Services with one tap and follow a service", async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 768 });
    await page.goto("/");
    await page.getByRole("button", { name: "Browse services" }).tap();
    await page.locator("#services-menu").getByRole("link", { name: "IV Sedation", exact: true }).tap();
    await expect(page).toHaveURL(/\/iv-sedation\/$/);
    await expect(page.locator("#services-menu")).toBeHidden();
  });

  test("small phones have separate, reachable call and text actions", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    await page.goto("/contact-waikiki-dental/");
    const bar = page.locator(".fixed.inset-x-0.bottom-0");
    for (const [label, scheme] of [["Call the office", "tel"], ["Text the office", "sms"]]) {
      const link = bar.getByRole("link", { name: new RegExp(label) });
      await expect(link).toHaveAttribute("href", `${scheme}:+19167726248`);
      const box = await link.boundingBox();
      expect(box!.width).toBeGreaterThanOrEqual(44);
      expect(box!.height).toBeGreaterThanOrEqual(44);
      expect(await link.evaluate((el) => {
        const r = el.getBoundingClientRect();
        return el.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2));
      })).toBe(true);
    }
    await page.getByRole("button", { name: "Open navigation" }).tap();
    const menu = page.getByRole("dialog", { name: "Site navigation" });
    await expect(menu.getByRole("link", { name: /Text the office/ })).toBeVisible();
    await menu.getByRole("link", { name: "Request Appointment" }).tap();
    await expect(page).toHaveURL(/\/request-appointment\/$/);
    await expect(menu).toBeHidden();
    await expect(page.getByRole("navigation", {name: "Contact the front desk"}).getByRole("link", { name: /Text us/ })).toHaveAttribute("href", "sms:+19167726248");
  });
});
