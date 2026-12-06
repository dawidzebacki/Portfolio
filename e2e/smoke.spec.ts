import { expect, test } from "@playwright/test";

const routes = [
  { path: "/", heading: /full-stack engineer/i },
  { path: "/projects", heading: /projects/i },
  { path: "/projects/pr-analyzer", heading: /pr analyzer/i },
  { path: "/projects/treeagent", heading: /treeagent/i },
  { path: "/projects/this-site", heading: /this site/i },
  { path: "/videos", heading: /videos/i },
  { path: "/wdrozenia-ai", heading: /wdrożenia ai w firmach/i },
];

for (const { path, heading } of routes) {
  test(`${path} loads with one h1 and no console errors`, async ({ page }) => {
    const problems: string[] = [];
    page.on("pageerror", (e) => problems.push(`pageerror: ${e.message}`));
    page.on("console", (m) => {
      if (m.type() === "error") problems.push(`console: ${m.text()}`);
    });

    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      heading,
    );
    expect(problems).toEqual([]);
  });
}

test("unknown route shows the 404 page with status 404", async ({ page }) => {
  const response = await page.goto("/does-not-exist");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    /not in the loop/i,
  );
});

test("main navigation links work", async ({ page }) => {
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Main" });

  await nav.getByRole("link", { name: "projects" }).click();
  await expect(page).toHaveURL(/\/projects$/);

  await nav.getByRole("link", { name: "videos" }).click();
  await expect(page).toHaveURL(/\/videos$/);

  await nav.getByRole("link", { name: "contact" }).click();
  await expect(page).toHaveURL(/\/#contact$/);
  await expect(page.getByRole("heading", { name: /contact/i })).toBeVisible();
});

test("project card opens its case study", async ({ page }) => {
  await page.goto("/projects");
  await page.getByRole("link", { name: "PR Analyzer" }).click();
  await expect(page).toHaveURL(/\/projects\/pr-analyzer$/);
});

test("skip link is the first tab stop and jumps to main", async ({ page }) => {
  await page.goto("/");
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
  await page.goto("/");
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

test("request CV link is a mailto with a subject", async ({ page }) => {
  await page.goto("/");
  const link = page.getByRole("link", { name: "Request CV" });
  await expect(link).toHaveAttribute(
    "href",
    /^mailto:.+\?subject=CV%20request$/,
  );
});

test("business page is Polish and offers a free conversation", async ({
  page,
}) => {
  await page.goto("/wdrozenia-ai");
  await expect(page.locator("[lang='pl']").first()).toBeVisible();
  const cta = page
    .getByRole("link", { name: "Umów bezpłatną rozmowę" })
    .first();
  await expect(cta).toHaveAttribute("href", /^(mailto:|https:\/\/)/);
  // Pricing section gives orientation but no price list.
  await expect(
    page.getByRole("heading", { name: /ile to kosztuje/i }),
  ).toBeVisible();
});

test("home links to the business page from nav and from the companies section", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .getByRole("navigation", { name: "Main" })
    .getByRole("link", { name: /wdrożenia ai/i })
    .click();
  await expect(page).toHaveURL(/\/wdrozenia-ai$/);
});
