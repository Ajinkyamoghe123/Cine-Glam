import { expect, test } from "@playwright/test";

test("home exposes the primary project CTA and selected work", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /your complete 360° brand & marketing partner/i })).toBeVisible();
  await expect(page.getByRole("link", { name: /let.s build your brand/i }).first()).toBeVisible();
  await expect(page.getByRole("heading", { name: /selected work/i })).toBeVisible();
});

test("home filters selected work without leaving the page", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("link", { name: /shri mangal bhog/i })).toBeVisible();

  await page.getByRole("button", { name: "Photography", exact: true }).click();

  await expect(page).toHaveURL(/127\.0\.0\.1:4173\/$/);
  await expect(page.getByRole("link", { name: /asankhrang fashion|rivaazz ecommerce/i }).first()).toBeVisible();
  await expect(page.getByRole("button", { name: "Photography", exact: true })).toHaveAttribute("aria-pressed", "true");
});
