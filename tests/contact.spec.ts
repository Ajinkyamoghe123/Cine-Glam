import { expect, test } from "@playwright/test";

test("contact form confirms a valid enquiry locally", async ({ page }) => {
  await page.route("https://formsubmit.co/ajax/ajinkyamoghe2@gmail.com", async (route) => {
    const payload = JSON.parse(route.request().postData() ?? "{}");
    expect(payload).toMatchObject({
      name: "Asha Mehta",
      company: "Northstar Foods",
      industry: "Food & Hospitality",
      email: "asha@example.com",
      phone: "+919876543210",
      requirements: "Digital Marketing & Advertising, Photography & Video Production",
      budget: "₹50,000–₹1 lakh",
      _subject: "New CineGlam Media project enquiry",
      message: "Launch a seasonal film and content system.",
    });
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ success: true }),
    });
  });

  await page.goto("/contact");
  await page.getByLabel("Contact name", { exact: true }).fill("Asha Mehta");
  await page.getByLabel("Business name").fill("Northstar Foods");
  await page.getByLabel("Email").fill("asha@example.com");
  await page.getByLabel("Industry", { exact: true }).selectOption("Food & Hospitality");
  await page.getByLabel("Phone (optional)").fill("+919876543210");
  await page.getByRole("checkbox", { name: "Digital Marketing & Advertising" }).check();
  await page.getByRole("checkbox", { name: "Photography & Video Production" }).check();
  await page.getByLabel("Estimated budget range (INR)").selectOption("₹50,000–₹1 lakh");
  await page.getByLabel("Business goals & project brief").fill("Launch a seasonal film and content system.");
  await page.getByRole("button", { name: /send enquiry/i }).click();
  await expect(page.getByText(/thanks|we'll be in touch/i)).toBeVisible();
});

test("supporting routes stay within a narrow viewport", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const route of ["/about", "/process", "/studio", "/contact", "/services", "/work", "/work/business-education-films"]) {
    await page.goto(route);
    await expect(page.locator("body")).toHaveJSProperty("scrollWidth", 390);
  }
});


test("required fields are validated before sending an enquiry", async ({ page }) => {
  let sent = false;
  await page.route("https://formsubmit.co/ajax/**", async (route) => { sent = true; await route.abort(); });
  await page.goto("/contact");
  await page.getByRole("button", { name: /send enquiry/i }).click();
  await expect(page.getByText("Select your industry.", { exact: true })).toBeVisible();
  await expect(page.getByText("Select at least one marketing requirement.")).toBeVisible();
  await expect(page.getByText("Select an estimated budget range.")).toBeVisible();
  expect(sent).toBe(false);
});
