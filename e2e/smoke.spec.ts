import { expect, test } from "@playwright/test";

const routes = [
  { path: "/en", heading: /ai engineer/i, lang: "en" },
  { path: "/en/projects", heading: /projects/i, lang: "en" },
  { path: "/en/projects/pr-analyzer", heading: /pr analyzer/i, lang: "en" },
  { path: "/en/projects/glazurdar-quotes", heading: /glazurdar/i, lang: "en" },
  { path: "/en/projects/orastudio", heading: /ora\.studio/i, lang: "en" },
  { path: "/en/projects/treeagent", heading: /treeagent/i, lang: "en" },
  { path: "/en/projects/this-site", heading: /this site/i, lang: "en" },
  { path: "/en/videos", heading: /videos/i, lang: "en" },
  {
    path: "/en/ai-implementation",
    heading: /ai implementation for companies/i,
    lang: "en",
  },
  { path: "/pl", heading: /inżynier ai/i, lang: "pl" },
  { path: "/pl/projects", heading: /projekty/i, lang: "pl" },
  { path: "/pl/projects/pr-analyzer", heading: /pr analyzer/i, lang: "pl" },
  { path: "/pl/projects/glazurdar-quotes", heading: /glazurdar/i, lang: "pl" },
  { path: "/pl/projects/orastudio", heading: /ora\.studio/i, lang: "pl" },
  { path: "/pl/projects/treeagent", heading: /treeagent/i, lang: "pl" },
  { path: "/pl/projects/this-site", heading: /ta strona/i, lang: "pl" },
  { path: "/pl/videos", heading: /filmy/i, lang: "pl" },
  {
    path: "/pl/wdrozenia-ai",
    heading: /wdrożenia ai w firmach/i,
    lang: "pl",
  },
];

for (const { path, heading, lang } of routes) {
  test(`${path} loads with one h1, lang=${lang} and no console errors`, async ({
    page,
  }) => {
    const problems: string[] = [];
    page.on("pageerror", (e) => problems.push(`pageerror: ${e.message}`));
    page.on("console", (m) => {
      if (m.type() === "error") problems.push(`console: ${m.text()}`);
    });

    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.locator("html")).toHaveAttribute("lang", lang);
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      heading,
    );
    expect(problems).toEqual([]);
  });
}

test("unknown route shows the 404 page with status 404", async ({ page }) => {
  const response = await page.goto("/en/does-not-exist");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    /not in the loop/i,
  );
});

test("a business slug from the other language is a 404", async ({ page }) => {
  expect((await page.goto("/en/wdrozenia-ai"))?.status()).toBe(404);
  expect((await page.goto("/pl/ai-implementation"))?.status()).toBe(404);
});

test("root redirects by the browser language", async ({ browser }) => {
  for (const [locale, expected] of [
    ["pl-PL", /\/pl$/],
    ["de-DE", /\/en$/],
    ["en-GB", /\/en$/],
  ] as const) {
    const context = await browser.newContext({ locale });
    const page = await context.newPage();
    await page.goto("/");
    expect(page.url()).toMatch(expected);
    await context.close();
  }
});

test("main navigation links work (EN)", async ({ page }) => {
  await page.goto("/en");
  const nav = page.getByRole("navigation", { name: "Main" });

  await nav.getByRole("link", { name: "projects" }).click();
  await expect(page).toHaveURL(/\/en\/projects$/);

  await nav.getByRole("link", { name: "videos" }).click();
  await expect(page).toHaveURL(/\/en\/videos$/);

  await nav.getByRole("link", { name: "contact" }).click();
  await expect(page).toHaveURL(/\/en#contact$/);
  await expect(page.getByRole("heading", { name: /contact/i })).toBeVisible();
});

test("main navigation links work (PL)", async ({ page }) => {
  await page.goto("/pl");
  const nav = page.getByRole("navigation", { name: "Główna" });

  await nav.getByRole("link", { name: "projekty" }).click();
  await expect(page).toHaveURL(/\/pl\/projects$/);

  await nav.getByRole("link", { name: "filmy" }).click();
  await expect(page).toHaveURL(/\/pl\/videos$/);

  await nav.getByRole("link", { name: "wdrożenia ai" }).click();
  await expect(page).toHaveURL(/\/pl\/wdrozenia-ai$/);
});

test("project card opens its case study", async ({ page }) => {
  await page.goto("/en/projects");
  await page.getByRole("link", { name: "PR Analyzer" }).click();
  await expect(page).toHaveURL(/\/en\/projects\/pr-analyzer$/);
});

test("language switcher keeps you on the same page", async ({ page }) => {
  await page.goto("/en/projects/pr-analyzer");
  await page.getByRole("link", { name: "Przełącz na polski" }).click();
  await expect(page).toHaveURL(/\/pl\/projects\/pr-analyzer$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "pl");

  await page.getByRole("link", { name: "Switch to English" }).click();
  await expect(page).toHaveURL(/\/en\/projects\/pr-analyzer$/);
});

test("language switcher maps the business page to its sibling slug", async ({
  page,
}) => {
  await page.goto("/en/ai-implementation");
  await page.getByRole("link", { name: "Przełącz na polski" }).click();
  await expect(page).toHaveURL(/\/pl\/wdrozenia-ai$/);

  await page.getByRole("link", { name: "Switch to English" }).click();
  await expect(page).toHaveURL(/\/en\/ai-implementation$/);
});

test("pages declare canonical and hreflang alternates", async ({ page }) => {
  await page.goto("/en/projects");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    /\/en\/projects$/,
  );
  await expect(
    page.locator('link[rel="alternate"][hreflang="pl"]'),
  ).toHaveAttribute("href", /\/pl\/projects$/);
  await expect(
    page.locator('link[rel="alternate"][hreflang="x-default"]'),
  ).toHaveAttribute("href", /\/en\/projects$/);
});

test("skip link is the first tab stop and jumps to main", async ({ page }) => {
  await page.goto("/en");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to content" });
  await expect(skip).toBeFocused();
  await expect(skip).toBeVisible();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main$/);
});

test("theme toggle cycles system, light, dark and persists", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/en");
  const html = page.locator("html");
  const toggle = page.getByRole("button", { name: /^Theme:/ });

  await expect(toggle).toHaveText("system");
  await expect(html).not.toHaveClass(/dark/);

  await toggle.click(); // light
  await expect(toggle).toHaveText("light");
  await toggle.click(); // dark
  await expect(toggle).toHaveText("dark");
  await expect(html).toHaveClass(/dark/);

  await page.reload();
  await expect(html).toHaveClass(/dark/);
});

test("theme toggle speaks Polish on /pl", async ({ page }) => {
  await page.goto("/pl");
  await expect(page.getByRole("button", { name: /^Motyw:/ })).toHaveText(
    "auto",
  );
});

test("request CV link is a mailto with a localized subject", async ({
  page,
}) => {
  await page.goto("/en");
  await expect(page.getByRole("link", { name: "Request CV" })).toHaveAttribute(
    "href",
    /^mailto:.+\?subject=CV%20request$/,
  );
  await page.goto("/pl");
  await expect(page.getByRole("link", { name: "Poproś o CV" })).toHaveAttribute(
    "href",
    /^mailto:.+\?subject=Pro%C5%9Bba%20o%20CV$/,
  );
});

test("business page (PL) offers a free conversation and no price list", async ({
  page,
}) => {
  await page.goto("/pl/wdrozenia-ai");
  const cta = page
    .getByRole("link", { name: "Umów bezpłatną rozmowę" })
    .first();
  await expect(cta).toHaveAttribute("href", /^(mailto:|https:\/\/)/);
  await expect(
    page.getByRole("heading", { name: /ile to kosztuje/i }),
  ).toBeVisible();
});

test("business page (EN) says where I work on site and where remotely", async ({
  page,
}) => {
  await page.goto("/en/ai-implementation");
  const cta = page
    .getByRole("link", { name: "Book a free intro call" })
    .first();
  await expect(cta).toHaveAttribute("href", /^(mailto:|https:\/\/)/);
  await expect(page.getByText(/in Poland, yes/i)).toBeVisible();
  await expect(page.getByText(/remotely/i).first()).toBeVisible();
});

test("home links to the business page from nav and from the companies section", async ({
  page,
}) => {
  await page.goto("/en");
  await page
    .getByRole("navigation", { name: "Main" })
    .getByRole("link", { name: /ai for business/i })
    .click();
  await expect(page).toHaveURL(/\/en\/ai-implementation$/);

  await page.goto("/pl");
  await page
    .getByRole("link", { name: /wdrożenia ai w firmach/i })
    .first()
    .click();
  await expect(page).toHaveURL(/\/pl\/wdrozenia-ai$/);
});

test("footer name jumps back to the top", async ({ page }) => {
  await page.goto("/en");
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  expect(await page.evaluate(() => window.scrollY)).toBeGreaterThan(200);
  await page
    .getByRole("contentinfo")
    .getByRole("link", { name: "Dawid Zębacki" })
    .click();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
});

test("llms.txt is plain text and lists both languages", async ({ request }) => {
  const res = await request.get("/llms.txt");
  expect(res.status()).toBe(200);
  expect(res.headers()["content-type"]).toContain("text/plain");
  const body = await res.text();
  expect(body).toMatch(/^# Dawid Zębacki/);
  expect(body).toContain("/en/ai-implementation");
  expect(body).toContain("/pl/wdrozenia-ai");
});
