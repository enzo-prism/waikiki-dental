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

  await page.goto("/michael-narodovich-dmd/");
  await expect(page.locator("[data-wd-ownership-about]")).toHaveText(aboutSentence);

  await page.goto("/waikiki-dental-roseville/");
  await expect(page.locator("[data-wd-ownership-about]")).toHaveText(aboutSentence);
});
