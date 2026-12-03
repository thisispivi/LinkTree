import { expect, test } from "@playwright/test";

test("every link goes somewhere real", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("Contact Me", { exact: true })).toBeVisible();
  const hrefs = await page
    .locator("a[href]")
    .evaluateAll((links) =>
      links.map((link) => link.getAttribute("href") ?? "")
    );
  expect(hrefs.length).toBeGreaterThan(5);
  for (const href of hrefs) expect(href).toMatch(/^(https:\/\/|mailto:|#)/);
});

test("the chosen language survives a reload", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /language/i }).click();
  await page.getByRole("button", { name: "Italiano" }).click();
  await expect(page.getByText("Contattami", { exact: true })).toBeVisible();
  await page.reload();
  await expect(page.getByText("Contattami", { exact: true })).toBeVisible();
});

test("the page still works when storage is blocked", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new DOMException("blocked", "SecurityError");
      },
    });
  });
  await page.goto("/");
  await page.getByRole("button", { name: /language/i }).click();
  await page.getByRole("button", { name: "Italiano" }).click();
  await expect(page.getByText("Contattami", { exact: true })).toBeVisible();
});
