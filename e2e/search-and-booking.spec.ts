import { expect, test } from "@playwright/test";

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
  await page.goto("/");
  const header = page.getByRole("banner");
  await header.getByRole("link", { name: "Services", exact: true }).click();
  await expect(page).toHaveURL(/\/roseville-dental-care\/$/);
  await header.getByRole("link", { name: "Dr. Narodovich", exact: true }).click();
  await expect(page.locator("main h1")).toContainText("Dr. Narodovich");
  await page.locator("main").getByRole("link", { name: "Request Appointment", exact: true }).first().click();
  await expect(page).toHaveURL(/\/request-appointment\/$/);
  await expect(page.getByRole("form", { name: "Request an appointment" })).toBeVisible();
});
