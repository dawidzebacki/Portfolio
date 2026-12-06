import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const pages = [
  "/en",
  "/en/projects/pr-analyzer",
  "/en/ai-implementation",
  "/pl",
  "/pl/projects/treeagent",
  "/pl/wdrozenia-ai",
];
const themes = ["light", "dark"] as const;

for (const path of pages) {
  for (const theme of themes) {
    test(`axe: ${path} (${theme}) has no WCAG 2.2 AA violations`, async ({
      page,
    }) => {
      await page.addInitScript((t) => localStorage.setItem("theme", t), theme);
      await page.goto(path);
      await expect(page.locator("html")).toHaveClass(
        theme === "dark" ? /dark/ : /^(?!.*dark)/,
      );

      // Measure at rest: the hero note fades in, and contrast read
      // mid-fade is not what visitors end up seeing.
      await page.evaluate(() =>
        Promise.all(document.getAnimations().map((a) => a.finished)),
      );

      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();

      const summary = results.violations.map((v) => ({
        id: v.id,
        impact: v.impact,
        nodes: v.nodes.map((n) => n.target.join(" ")),
      }));
      expect(summary).toEqual([]);
    });
  }
}
