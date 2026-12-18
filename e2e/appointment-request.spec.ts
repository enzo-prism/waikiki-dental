import { expect, test } from "@playwright/test";
import { FORMSPREE_ENDPOINT } from "../src/lib/forms";

const path = "/request-appointment/";
const post = /formspree\.io\/f\//;
const phone = "(916) 555-0123";

test.beforeEach(async ({ page }) => {
  // Never send test messages to the practice, even if a test forgets its mock.
  await page.route(post, (route) => route.abort());
  await page.addInitScript(() => {
    window.__waikikiGtagCalls = [];
    window.gtag = (...args) => {
      window.__waikikiGtagCalls!.push(args);
    };
  });
});

for (const width of [320, 375, 390, 430, 768, 1024, 1440]) {
  test(`request layout and direct actions at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto(path);
    await expect(page.locator("iframe")).toHaveCount(0);
    const nav = page.getByRole("navigation", {
      name: "Contact the front desk",
    });
    for (const href of [
      "tel:+19167726248",
      "sms:+19167726248",
      "mailto:office@waikikidental.com",
    ]) {
      const link = nav.locator(`a[href="${href}"]`);
      await expect(link).toBeInViewport();
      const box = (await link.boundingBox())!;
      expect(box.height).toBeGreaterThanOrEqual(44);
      expect(box.width).toBeGreaterThanOrEqual(44);
    }
    await page.getByLabel("Preferred day").selectOption("Wednesday");
    await page.getByLabel("Preferred time").selectOption("Afternoon");
    for (const method of ["Call", "Text", "Email"]) {
      const form = page.getByRole("form");
      await form.getByText(method, { exact: true }).click();
      await expect(form.getByRole("radio", { name: method })).toBeChecked();
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
      expect(
        await form
          .locator("input:not(.sr-only):visible, select, button")
          .evaluateAll((els) =>
            els.every(
              (el) =>
                el.getBoundingClientRect().right <= innerWidth &&
                el.getBoundingClientRect().left >= 0,
            ),
          ),
      ).toBe(true);
    }
  });
}

for (const method of ["Call", "Text", "Email"]) {
  test(`${method} sends only selected contact, once, and reports a request`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 780 });
    const submissions: unknown[] = [];
    let release!: () => void;
    const wait = new Promise<void>((resolve) => {
      release = resolve;
    });
    await page.route(post, async (route) => {
      expect(route.request().url()).toBe(FORMSPREE_ENDPOINT);
      expect(route.request().method()).toBe("POST");
      submissions.push(route.request().postDataJSON());
      await wait;
      await route.fulfill({ json: { ok: true, next: "/thanks" } });
    });
    await page.goto(path + "?utm_source=qa&gclid=test");
    const form = page.getByRole("form");
    await form.getByLabel("Your name").fill("Test Visitor");
    await form.getByLabel("Phone number").fill(phone);
    await form.getByRole("checkbox").check();
    await form.getByText("Email", { exact: true }).click();
    await expect(form.getByRole("checkbox")).not.toBeChecked();
    await form.getByLabel("Email address").fill("qa@example.com");
    await form.getByText(method, { exact: true }).click();
    await form.getByLabel("Preferred day").selectOption("Wednesday");
    await form.getByLabel("Preferred time").selectOption("Afternoon");
    await form.getByRole("checkbox").check();
    await form.getByRole("button").click();
    await expect(form.getByRole("button")).toBeDisabled();
    await form.evaluate((el) => (el as HTMLFormElement).requestSubmit());
    release();
    await expect(
      page.getByRole("heading", { name: "Request sent" }),
    ).toBeFocused();
    await expect(page.getByRole("status")).toContainText(
      method.toLowerCase() + " you",
    );
    await expect(page.getByRole("status")).toContainText(
      "pending until we confirm it with you",
    );
    expect(submissions).toHaveLength(1);
    expect(submissions[0]).toMatchObject({
      form_type: "appointment_request",
      name: "Test Visitor",
      reply_preference: method,
      preferred_day: "Wednesday",
      preferred_time: "Afternoon",
      contact_consent: "Yes",
      subject: "Appointment request — Waikiki Dental",
      ...(method === "Email" ? { email: "qa@example.com" } : { phone }),
    });
    expect(JSON.stringify(submissions)).not.toMatch(
      /gclid|utm_|appointment_reason|notes/,
    );
    expect(JSON.stringify(submissions)).not.toContain(
      method === "Email" ? phone : "qa@example.com",
    );
    expect(await page.evaluate(() => window.__waikikiGtagCalls)).toEqual([
      ["event", "appointment_request_start"],
      ["event", "appointment_request_sent"],
      [
        "event",
        "generate_lead",
        { form_type: "appointment_request", page_path: "/conversion" },
      ],
    ]);
    await page
      .getByRole("button", { name: "Request another appointment" })
      .click();
    await expect(form.getByLabel("Your name")).toBeFocused();
    await expect(form.getByLabel("Your name")).toHaveValue("");
    await expect(form.getByLabel("Phone number")).toHaveValue("");
    await form.getByLabel("Your name").fill("Next Visitor");
    expect(
      await page.evaluate(() => window.__waikikiGtagCalls?.at(-1)),
    ).toEqual(["event", "appointment_request_start"]);
  });
}

test("validation, failed delivery and retry keep the request intact", async ({
  page,
}) => {
  let attempts = 0;
  await page.route(post, async (route) => {
    ++attempts;
    if (attempts === 1) return route.abort();
    if (attempts === 2)
      return route.fulfill({ status: 429, json: { ok: false } });
    if (attempts === 3)
      return route.fulfill({ status: 200, body: "<html>blocked</html>" });
    return route.fulfill({ json: { ok: attempts > 4 } });
  });
  await page.goto(path);
  const form = page.getByRole("form");
  const submit = form.getByRole("button");
  await submit.click();
  await expect(form.getByLabel("Your name")).toBeFocused();
  await form.getByLabel("Your name").fill("Test Visitor");
  await form.getByLabel("Phone number").fill("123");
  await form.getByRole("checkbox").check();
  await submit.click();
  await expect(form.getByLabel("Phone number")).toBeFocused();
  expect(attempts).toBe(0);
  await form.getByLabel("Phone number").fill(phone);
  for (let i = 0; i < 4; i++) {
    await submit.click();
    await expect(form.getByRole("alert")).toBeFocused();
    await expect(form.getByLabel("Phone number")).toHaveValue(phone);
    await expect(form.getByRole("checkbox")).toBeChecked();
    expect(
      await page.evaluate(() =>
        window.__waikikiGtagCalls!.filter(
          (args) => args[1] === "generate_lead",
        ),
      ),
    ).toEqual([]);
  }
  await submit.click();
  await expect(
    page.getByRole("heading", { name: "Request sent" }),
  ).toBeVisible();
  expect(
    await page.evaluate(() =>
      window.__waikikiGtagCalls?.map((call) => call[1]),
    ),
  ).toEqual([
    "appointment_request_start",
    ...Array(4).fill("appointment_request_error"),
    "appointment_request_sent",
    "generate_lead",
  ]);
});

test("direct contact works without JavaScript and native submission is disabled", async ({
  browser,
}) => {
  const page = await browser.newPage({ javaScriptEnabled: false });
  await page.goto(path);
  await expect(page.getByRole("form").getByRole("button")).toBeDisabled();
  await expect(
    page.locator('main a[href="mailto:office@waikikidental.com"]'),
  ).toBeVisible();
  await expect(page.getByRole("form")).toContainText(
    "Please enable JavaScript",
    { useInnerText: true },
  );
  await page.close();
});

test("keyboard switching, consent and the spam trap protect the form", async ({
  page,
  browserName,
}) => {
  await page.goto(path);
  const form = page.getByRole("form");
  await form.getByLabel("Your name").fill("Test Visitor");
  // macOS WebKit uses Option+Tab to include non-text controls.
  const tabKey =
    browserName === "webkit" && process.platform === "darwin"
      ? "Alt+Tab"
      : "Tab";
  await page.keyboard.press(tabKey);
  await expect(form.getByRole("radio", { name: "Call" })).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(form.getByRole("radio", { name: "Text" })).toBeChecked();
  await page.keyboard.press(tabKey);
  await expect(form.getByLabel("Mobile number")).toBeFocused();
  await page.keyboard.type(phone);
  await form.getByRole("button").click();
  await expect(form.getByRole("checkbox")).toBeFocused();
  await page.keyboard.press("Space");
  await form.locator("[name=_gotcha]").evaluate((el: HTMLInputElement) => {
    el.value = "bot";
  });
  await form.getByRole("button").click();
  await expect(form.getByRole("alert")).toContainText("reload");
  await expect(page.getByRole("heading", { name: "Request sent" })).toHaveCount(
    0,
  );
});

test("small phones keep the controls in reach at large text and after rotation", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto(path);
  await page.getByLabel("Preferred day").selectOption("Wednesday");
  const style = await page.addStyleTag({
    content: "html { font-size: 200% !important }",
  });
  await expect(page.locator("header button:visible").first()).toBeInViewport();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    320,
  );
  await style.evaluate((el) => (el as Element).remove());
  await page.setViewportSize({ width: 667, height: 375 });
  await expect(page.locator("header")).toHaveCSS("position", "static");
  await expect(page.getByLabel("Preferred day")).toHaveValue("Wednesday");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    667,
  );
});

test("navigation scopes contact events to this page and keeps details out of analytics", async ({
  context,
  page,
  baseURL,
}) => {
  // Exercise production-only analytics on the local build. Block external traffic.
  if (!baseURL || new URL(baseURL).hostname !== "127.0.0.1")
    throw Error("Local server required");
  await context.route("**/*", async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    if (url.hostname !== "waikikidental.com" || request.method() !== "GET")
      return route.abort();
    return route.fulfill({
      response: await route.fetch({
        url: baseURL + url.pathname + url.search,
        maxRedirects: 0,
      }),
    });
  });
  await page.goto("https://waikikidental.com/?utm_source=gbp&reason=private");
  await page
    .getByRole("banner")
    .getByRole("link", { name: "Request Appointment" })
    .click();
  await expect(page.getByRole("form")).toBeVisible();
  await page.evaluate(() =>
    document.addEventListener(
      "click",
      (e) => {
        if (
          (e.target as Element).closest(
            "a[href^='tel:'],a[href^='sms:'],a[href^='mailto:']",
          )
        )
          e.preventDefault();
      },
      true,
    ),
  );
  for (const link of await page.locator("main nav a").all()) await link.click();
  const calls = await page.evaluate(() => window.__waikikiGtagCalls!);
  const configs = calls.filter((call) => call[0] === "config");
  expect(configs).toHaveLength(1);
  expect(configs[0][2]).not.toHaveProperty("page_location");
  expect(calls.filter((call) => call[0] === "set").at(-1)?.[1]).toMatchObject({
    page_location: "https://waikikidental.com/conversion",
    page_referrer: "",
  });
  expect(
    calls.filter((call) => call[0] === "event").map((call) => call[1]),
  ).toEqual([
    "page_view",
    "scheduler_link_click",
    "page_view",
    "appointment_request_view",
    "phone_click",
    "sms_click",
    "email_click",
  ]);
  expect(JSON.stringify(calls)).not.toMatch(
    /private|request-appointment|91677|office@/,
  );
  await page.waitForLoadState("networkidle");
  await context.unrouteAll({ behavior: "wait" });
});
