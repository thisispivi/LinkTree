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

test("shared links have a preview", async ({ page }) => {
  await page.goto("/");
  for (const property of ["og:title", "og:description", "og:image", "og:url"])
    await expect(page.locator(`meta[property="${property}"]`)).toHaveAttribute(
      "content",
      /.+/
    );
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

test("the credits animate shut and end up hidden", async ({ page }) => {
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Credits" });
  const note = page.locator(".site-footer__note");
  await expect(note).toBeHidden();
  await toggle.click();
  await expect(note).toBeVisible();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await toggle.click();
  const running = await page
    .locator(".site-footer__panel")
    .evaluate((panel) => panel.getAnimations().length);
  expect(running).toBeGreaterThan(0);
  await expect(note).toBeHidden();
});
