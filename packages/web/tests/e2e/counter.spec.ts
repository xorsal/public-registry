import { test, expect } from "@playwright/test";

test("embedded wallet: read registry owner", async ({ page }) => {
  // Capture browser errors for debugging
  page.on("pageerror", (err) => {
    console.log(`[browser:error] ${err.message}`);
  });

  // 1. Navigate and wait for app
  await page.goto("/");
  await expect(page.locator("h1")).toContainText("Public Registry");

  // 2. Connect embedded wallet
  const embeddedButton = page.getByRole("button", { name: "Embedded" });
  await expect(embeddedButton).toBeVisible();
  await embeddedButton.click();

  // 3. Wait for wallet connection (PXE bootstrap + account registration)
  await expect(
    page.getByRole("button", { name: "Disconnect" }),
  ).toBeVisible({ timeout: 180_000 });

  // 4. Wait for registry card to appear
  const registryCard = page.getByTestId("registry-card");
  await expect(registryCard).toBeVisible({ timeout: 30_000 });

  // 5. Read owner
  const readButton = page.getByRole("button", { name: "Read Owner" });
  await expect(readButton).toBeVisible();
  await readButton.click();

  // Wait for value to load
  const ownerValue = page.getByTestId("owner-value");
  await expect(ownerValue).not.toHaveText("\u2014", { timeout: 60_000 });
  await expect(ownerValue).not.toHaveText("", { timeout: 5_000 });

  const owner = (await ownerValue.textContent())!.trim();
  console.log(`[test] Owner: ${owner}`);
  expect(owner).toMatch(/^0x[a-fA-F0-9]+$/);
});
