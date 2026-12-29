import { expect, test } from "@playwright/test";

const routes = [
  { path: "/services", heading: /complete marketing, built around your business/i, title: /services/i },
  { path: "/work", heading: /work that brings brands to life/i, title: /work/i },
  { path: "/work/shri-mangal-bhog", heading: /shri mangal bhog/i, title: /shri mangal bhog/i },
] as const;

for (const route of routes) {
  test(`${route.path} renders directly with route metadata and project CTA`, async ({ page }) => {
    await page.goto(route.path);
    await expect(page).toHaveTitle(route.title);
    await expect(page.getByRole("heading", { name: route.heading }).first()).toBeVisible();
    await expect(page.getByRole("link", { name: /let.s build your brand/i }).first()).toBeVisible();
  });
}

test("portfolio cards show a poster before loading each embedded film", async ({ page }) => {
  // Verify the lazy-player contract, independent of Google Drive's availability.
  await page.route("https://drive.google.com/thumbnail?**", route => route.fulfill({ path: "public/work/food-shri-mangal-bhog.jpg", contentType: "image/jpeg" }));
  await page.route("https://drive.google.com/file/d/**/preview", route => route.fulfill({ body: "<html><body>Film preview</body></html>", contentType: "text/html" }));
  await page.goto("/work");
  const project = page.getByRole("link", { name: /shri mangal bhog/i });
  await expect(project).toHaveAttribute("href", "/work/shri-mangal-bhog");
  await page.goto("/work/shri-mangal-bhog");
  await expect(page.locator(".project-page__film-card")).toHaveCount(3);
  await expect(page.locator(".project-page__film-poster")).toHaveCount(3);
  const posterSources = await page.locator(".project-page__film-poster img").evaluateAll((images) => images.map((image) => image.getAttribute("src")));
  expect(new Set(posterSources).size).toBe(3);
  expect(posterSources[0]).toMatch(/drive\.google\.com\/thumbnail\?id=/);
  await expect(page.locator("iframe[title^='Shri Mangal Bhog']")).toHaveCount(0);

  await page.locator(".project-page__film-poster").first().click();
  await expect(page.locator(".project-page__player iframe").first()).toHaveAttribute("src", /drive.google.com\/file\/d\/.*\/preview/);
});

test("fashion project exposes the supplied photo set on-site", async ({ page }) => {
  await page.goto("/work/asankhrang-fashion");
  await expect(page.locator(".project-gallery-item img")).toHaveCount(13);
  await expect(page.locator(".project-gallery-item img").first()).toHaveAttribute("src", /asankhrang-01\.jpg/);
  await expect(page.locator(".project-gallery-item img").last()).toHaveAttribute("src", /asankhrang-13\.jpg/);
});

test("Rivaazz project exposes the expanded local photo set", async ({ page }) => {
  await page.goto("/work/rivaazz-ecommerce");
  await expect(page.locator(".project-gallery-item img")).toHaveCount(13);
  await expect(page.locator(".project-gallery-item img").last()).toHaveAttribute("src", /rivaazz-13\.jpg/);
});

test("business education project shows five locally hosted frames", async ({ page }) => {
  await page.goto("/work/business-education-films");
  await expect(page.locator(".project-gallery-item img")).toHaveCount(5);
  await expect(page.locator(".project-gallery-item img").first()).toHaveAttribute("src", /business-education-01\.jpg/);
  await expect(page.locator(".project-gallery-item img").last()).toHaveAttribute("src", /business-education-05\.jpg/);
});


test("case-study page exposes all five business story sections without fabricated metrics", async ({ page }) => {
  await page.goto("/work/shri-mangal-bhog");
  const story = page.locator(".project-story");
  for (const label of ["Client", "Challenge / creative objective", "Our strategy / creative approach", "Services delivered", "Final outcome"]) {
    await expect(story.getByText(label, { exact: true })).toBeVisible();
  }
  await expect(story.getByText(/client-approved business impact metrics have not been provided/i)).toBeVisible();
});

test("unverified legacy case study is no longer public", async ({ page }) => {
  await page.goto("/work/the-ark");
  await expect(page.getByText(/this case study is not currently published/i)).toBeVisible();
  await expect(page.getByText(/320%|150%|4.8x/)).toHaveCount(0);
});

test("all eight service pillars are accessible and lead to a preselected enquiry", async ({ page }) => {
  await page.goto("/services");
  await expect(page.locator(".service-detail")).toHaveCount(8);
  await page.locator("#production").getByRole("link", { name: /discuss this service/i }).click();
  await expect(page.getByRole("checkbox", { name: "Photography & Video Production" })).toBeChecked();
});
