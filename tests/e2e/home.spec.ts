import { expect, test } from "@playwright/test";

test("home page has main demo heading", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Student Task Manager" })).toBeVisible();
  await expect(page.getByRole("link", { name: /start demo/i })).toBeVisible();
});
