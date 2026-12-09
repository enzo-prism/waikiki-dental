import { expect, test } from "@playwright/test";

const scheduler = "https://schedule.jarvisanalytics.com/frame?**";

for (const width of [320, 1280]) {
  test(`slow scheduler keeps booking help reachable at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    let release!: () => void;
    const wait = new Promise<void>((resolve) => { release = resolve; });
    await page.route(scheduler, async (route) => {
      await wait;
      await route.fulfill({ contentType: "text/html", body: "<button>New Patient</button>" });
    });
    await page.goto("/request-appointment/", { waitUntil: "domcontentloaded" });
    const booking = page.locator("#routine-booking");
    const status = booking.getByRole("status");
    const frame = booking.locator("iframe[data-jarvis-scheduler]");
    await expect(frame).toHaveAttribute("loading", "eager");
    await expect(status).toContainText("Loading the scheduler");
    await expect(status.locator("svg")).toHaveCSS("animation-name", "none");
    const before = await frame.boundingBox();
    await expect(status).toContainText("Taking longer", { timeout: 12000 });
    const help = booking.locator("div").filter({ has: page.getByRole("status") }).last();
    await expect(help.locator('a[href="tel:+19167726248"]')).toBeInViewport();
    await expect(help.locator('a[href="sms:+19167726248"]')).toBeInViewport();
    release();
    await expect(status).toHaveText("Routine appointments");
    await expect(frame.contentFrame().getByRole("button")).toBeVisible();
    expect((await frame.boundingBox())!.y).toBe(before!.y);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  });
}

test("blocked scheduling still provides direct contact", async ({ page }) => {
  await page.route(scheduler, (route) => route.abort());
  await page.goto("/request-appointment/");
  const booking = page.locator("#routine-booking");
  await expect(booking.getByRole("link", { name: "text us", exact: true })).toHaveAttribute("href", "sms:+19167726248");
  await expect(booking.getByRole("complementary").locator("a[href^='mailto:']")).toBeVisible();
});

test("service pages link to the relevant guides without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  for (const [slug, guides] of Object.entries({
    "iv-sedation": ["can-you-feel-pain-during-iv-sedation", "dental-sedation-for-strong-gag-reflex"],
    "dental-emergencies": ["knocked-out-tooth-first-aid-steps"],
    "dental-crowns": ["temporary-crown-fell-off-what-to-do", "tooth-pain-after-dental-crown"],
    "roseville-dental-implants": ["dental-implant-timeline-month-by-month"],
    "orthodontics": ["invisalign-vs-traditional-braces-adults"],
    "roseville-invisalign": ["invisalign-vs-traditional-braces-adults"],
    "traditional-braces": ["invisalign-vs-traditional-braces-adults"],
  })) {
    await page.goto(`/${slug}/`);
    for (const guide of guides) {
      await expect(page.locator(`main a[href="/guides/${guide}/"]`)).toBeVisible();
    }
    if (slug === "roseville-invisalign" || slug === "dental-crowns") {
      const faq = page.locator("main details").first();
      const name = await faq.locator("summary").innerText();
      await faq.locator("summary").click();
      const text = await faq.locator("p").innerText();
      const schema = (await page.locator('script[type="application/ld+json"]').allTextContents())
        .map((value) => JSON.parse(value)).find((item) => item["@type"] === "FAQPage");
      expect(schema.mainEntity).toContainEqual({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } });
    }
  }
  await context.close();
});

test("home, service directory, doctor and booking keep one working path", async ({ page }) => {
  await page.route(scheduler, (route) => route.fulfill({ contentType: "text/html", body: "<button>New Patient</button>" }));
  await page.goto("/");
  const header = page.getByRole("banner");
  await header.getByRole("link", { name: "Services", exact: true }).click();
  await expect(page).toHaveURL(/\/roseville-dental-care\/$/);
  await header.getByRole("link", { name: "Dr. Narodovich", exact: true }).click();
  await expect(page.locator("main h1")).toContainText("Michael Narodovich, DMD");
  await page.locator("main").getByRole("link", { name: "Request Appointment", exact: true }).first().click();
  await expect(page).toHaveURL(/\/request-appointment\/$/);
  await expect(page.frameLocator("iframe[data-jarvis-scheduler]").getByRole("button")).toBeVisible();
  await expect(page.getByRole("status")).toHaveText("Routine appointments");
});
