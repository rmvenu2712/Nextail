import { test, expect } from "@playwright/test";

test("browse, search, add to cart, and complete checkout", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Nextail");

  await page
    .getByRole("navigation", { name: "Main navigation" })
    .getByRole("link", { name: "Products", exact: true })
    .click();
  await expect(page).toHaveURL(/\/products/);

  // Search via the products page filter bar.
  await page.getByRole("searchbox", { name: /search products/i }).fill("phone");
  await page.getByRole("button", { name: "Search", exact: true }).click();
  await expect(page).toHaveURL(/q=phone/);

  const firstProduct = page.getByRole("link").filter({ hasText: /phone/i }).first();
  await firstProduct.click();
  await expect(page).toHaveURL(/\/products\/\d+/);

  await page.getByRole("button", { name: /add to cart/i }).click();
  await expect(page.getByRole("link", { name: /cart, 1 item/i })).toBeVisible();

  await page.getByRole("link", { name: /cart, 1 item/i }).click();
  await expect(page).toHaveURL("/cart");
  await expect(page.getByRole("heading", { name: "Your cart" })).toBeVisible();

  await page.getByRole("link", { name: "Checkout" }).click();
  await expect(page).toHaveURL("/checkout");

  await page.getByLabel("Full name").fill("Jane Doe");
  await page.getByLabel("Email").fill("jane@example.com");
  await page.getByLabel("Phone").fill("5551234567");
  await page.getByRole("button", { name: "Continue" }).click();

  await expect(page.getByRole("heading", { name: "Shipping address" })).toBeVisible();
  await page.getByLabel("Street address").fill("123 Main St");
  await page.getByLabel("City").fill("Springfield");
  await page.getByLabel("State / Region").fill("IL");
  await page.getByLabel("Postal code").fill("62704");
  await page.getByLabel("Country").fill("USA");
  await page.getByRole("button", { name: "Continue" }).click();

  await expect(page.getByRole("heading", { name: "Payment details" })).toBeVisible();
  await page.getByLabel("Name on card").fill("Jane Doe");
  await page.getByLabel("Card number").fill("4242424242424242");
  await page.getByLabel("Expiry (MM/YY)").fill("04/28");
  await page.getByLabel("CVC").fill("123");
  await page.getByRole("button", { name: "Continue" }).click();

  await expect(page.getByRole("heading", { name: "Review your order" })).toBeVisible();
  await page.getByRole("button", { name: "Place order" }).click();

  await expect(page).toHaveURL(/\/checkout\/success/);
  await expect(page.getByRole("heading", { name: "Order placed!" })).toBeVisible();
});
