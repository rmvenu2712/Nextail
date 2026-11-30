import { test, expect } from "@playwright/test";

test("toggles between light and dark mode and persists across reload", async ({ page }) => {
  await page.goto("/");

  const html = page.locator("html");
  const toggle = page.getByRole("button", { name: /switch to (dark|light) mode/i });

  // Resolve to a known starting theme regardless of OS color-scheme default.
  if (!(await html.evaluate((el) => el.classList.contains("dark")))) {
    await toggle.click();
  }
  await expect(html).toHaveClass(/dark/);

  await toggle.click();
  await expect(html).not.toHaveClass(/dark/);

  await toggle.click();
  await expect(html).toHaveClass(/dark/);

  await page.reload();
  await expect(html).toHaveClass(/dark/);
});
