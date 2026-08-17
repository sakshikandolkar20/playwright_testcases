import { test, expect } from "@playwright/test";

test("Verify Login with Valid Credentials", async ({ page }) => {
  // Step 1: Open the login page
  await page.goto("https://www.saucedemo.com/");

  // Step 2: Enter valid username
  await page.locator('[data-test="username"]').fill("standard_user");

  // Step 3: Enter valid password
  await page.locator('[data-test="password"]').fill("secret_sauce");

  // Step 4: Click Login
  await page.locator('[data-test="login-button"]').click();

  // Step 5: Verify that login was successful
  await expect(page).toHaveURL(/inventory.html/);
});
