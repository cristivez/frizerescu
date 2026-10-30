import { test, expect } from "@playwright/test";

const SLUGS = ["pipera", "kaufland-pipera", "kaufland-mega-mall", "kaufland-otopeni"] as const;

for (const slug of SLUGS) {
  test(`/${slug} emits a HairSalon schema pointing at its own URL`, async ({ page }) => {
    await page.goto(`/${slug}`);
    const blocks = await page
      .locator('script[type="application/ld+json"]')
      .allTextContents();
    const salon = blocks.map((b) => JSON.parse(b)).find((o) => o["@type"] === "HairSalon");
    expect(salon.url).toBe(`https://frizerescu.ro/${slug}`);
  });

  test(`/${slug} has one h1 and a canonical link`, async ({ page }) => {
    await page.goto(`/${slug}`);
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      `https://frizerescu.ro/${slug}`,
    );
  });
}

test("an unknown slug 404s rather than rendering an empty page", async ({ page }) => {
  const res = await page.goto("/nu-exista");
  expect(res!.status()).toBe(404);
});

test("each location page links to the other shops", async ({ page }) => {
  await page.goto("/pipera");
  await expect(page.locator('a[href="/kaufland-pipera"]').first()).toBeVisible();
  await expect(page.locator('a[href="/kaufland-mega-mall"]').first()).toBeVisible();
  await expect(page.locator('a[href="/kaufland-otopeni"]').first()).toBeVisible();
});

test("/kaufland-otopeni is a real shop page: bookable, callable, local title", async ({ page }) => {
  await page.goto("/kaufland-otopeni");
  await expect(page).toHaveTitle(/^Frizerie Otopeni/);
  await expect(
    page.locator('main a[href="https://mero.ro/p/frizerescu-kaufland-otopeni"]').first(),
  ).toBeVisible();
  await expect(page.locator('main img[src*="kaufland-otopeni.jpg"]').first()).toBeVisible();
  await expect(page.getByText(/În curând|Coming soon/i)).toHaveCount(0);

  const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
  const salon = blocks.map((b) => JSON.parse(b)).find((o) => o["@type"] === "HairSalon");
  expect(salon.address.streetAddress).toBe("Strada 23 August, nr. 183");
  expect(salon.image).toBe("https://frizerescu.ro/images/locations/kaufland-otopeni.jpg");
  expect(salon.openingHoursSpecification.length).toBeGreaterThan(0);
  expect(salon.telephone).toBe("+40728888128");
  await expect(page.locator('main a[href="tel:+40728888128"]').first()).toBeVisible();
});

test("/en/kaufland-otopeni self-canonicals and uses the English local title", async ({ page }) => {
  await page.goto("/en/kaufland-otopeni");
  await expect(page).toHaveTitle(/^Barbershop Otopeni/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://frizerescu.ro/en/kaufland-otopeni",
  );
});

test("language switch preserves the location route", async ({ page }) => {
  await page.goto("/pipera");
  // Clicking a Next Link while React is still hydrating drops the click (the
  // client router isn't attached yet). On CI's dev server that window is wide
  // enough to hit reliably, so retry click+assert as a unit until navigation
  // sticks — a genuine routing regression still fails: the URL never becomes
  // /en/pipera no matter how many clicks.
  await expect(async () => {
    await page.getByRole("link", { name: "English" }).click();
    await expect(page).toHaveURL("/en/pipera", { timeout: 2_000 });
  }).toPass({ timeout: 15_000 });
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
});

test("switching back to Romanian links to the unprefixed URL, not via a redirect", async ({ page }) => {
  await page.goto("/en/pipera");
  const ro = page.getByRole("link", { name: "Română" });
  await expect(ro).toHaveAttribute("href", "/pipera");
  await expect(async () => {
    await ro.click();
    await expect(page).toHaveURL("/pipera", { timeout: 2_000 });
  }).toPass({ timeout: 15_000 });
  await expect(page.locator("html")).toHaveAttribute("lang", "ro");
});
