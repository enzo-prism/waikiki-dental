import { expect, test } from "@playwright/test";

const trustLead = "Privately owned and locally run by Dr. Narodovich.";
const aboutSentence =
  "Waikiki Dental is privately owned and locally run by Dr. Narodovich, with no corporate or private-equity owners, just your neighborhood dental team.";
const meta =
  "Roseville dentist Dr. Narodovich offers monitored IV sedation and dental implants at a privately owned, locally run practice in Roseville, CA.";

test("homepage trust line, doctor sentence, and ownership metadata", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("[data-wd-ownership-trust]")).toContainText(trustLead);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", meta);

  const homeSchemas = await page.locator('script[type="application/ld+json"]').allTextContents();
  const dentist = homeSchemas
    .flatMap((schema) => JSON.parse(schema))
    .find((node) => node["@type"] === "Dentist");
  expect(dentist.description).toBe(meta);
  expect(dentist.slogan).toBe(trustLead);

  await page.goto("/dr-narodovich/");
  await expect(page.locator("[data-wd-ownership-about]")).toHaveText(aboutSentence);

  await page.goto("/waikiki-dental-roseville/");
  await expect(page.locator("[data-wd-ownership-about]")).toHaveText(aboutSentence);
});

const verbatimGoogleReviewQuotes = [
  "Dr. Mike is a friendly, professional, talented dentist. I especially appreciate his sedation services.",
  "Great location and welcoming team. Dr. Mike is awesome.",
] as const;

test("visible copy uses Dr. Narodovich except verbatim Google review quotes", async ({ page }) => {
  for (const path of ["/", "/patient-testimonials/", "/dr-narodovich/"]) {
    await page.goto(path);
    const html = await page.content();
    let remainder = html;
    for (const quote of verbatimGoogleReviewQuotes) {
      remainder = remainder.split(quote).join("");
    }
    expect(remainder, path).not.toContain("Dr. Mike");
    expect(remainder, path).not.toContain("/michael-narodovich-dmd");
  }
  await page.goto("/patient-testimonials/");
  for (const quote of verbatimGoogleReviewQuotes) {
    await expect(
      page.locator("blockquote").filter({ hasText: quote }),
    ).toHaveCount(1);
  }
});
