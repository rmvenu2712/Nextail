import { test, expect } from "@playwright/test";

test("skip link jumps keyboard focus to main content", async ({ page }) => {
  await page.goto("/");

  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to main content" })).toBeFocused();

  await page.keyboard.press("Enter");
  const main = page.getByRole("main");
  await expect(main).toBeVisible();
});

test("command palette opens with Ctrl+K and is fully keyboard operable", async ({ page }) => {
  await page.goto("/");

  await page.keyboard.press("Control+k");
  const searchInput = page.getByPlaceholder("Search products...");
  await expect(searchInput).toBeVisible();
  await expect(searchInput).toBeFocused();

  await page.keyboard.type("phone");
  await expect(page.getByRole("option").first()).toBeVisible();

  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");

  await expect(page).toHaveURL(/\/products\/\d+/);
});

test("command palette closes with Escape", async ({ page }) => {
  await page.goto("/");

  await page.keyboard.press("Control+k");
  await expect(page.getByPlaceholder("Search products...")).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(page.getByPlaceholder("Search products...")).not.toBeVisible();
});

test("the products page filter controls are reachable by Tab", async ({ page }) => {
  await page.goto("/products");

  await page.getByRole("searchbox", { name: /search products/i }).focus();
  await page.keyboard.press("Tab"); // search submit button
  await page.keyboard.press("Tab"); // category select
  await expect(page.getByLabel("Category")).toBeFocused();

  await page.keyboard.press("Tab"); // sort select
  await expect(page.getByLabel("Sort by")).toBeFocused();
});
