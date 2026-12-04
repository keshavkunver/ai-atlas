import { expect, test } from "@playwright/test";
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() =>
    localStorage.setItem("atlas-onboarded", "true"),
  );
});
test("skip navigation keeps the exhibit and focuses main", async ({ page }) => {
  await page.goto("/#impact/1");
  await expect(page.locator("main h1")).toHaveText("What does demand require?");
  await page.getByRole("link", { name: "Skip to exploration" }).focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#impact\/1$/);
  await expect(page.locator("main")).toBeFocused();
});
test("about returns focus to either opener", async ({ page }) => {
  await page.goto("/");
  const opener = page.getByRole("button", {
    name: "About the project",
    exact: true,
  });
  await opener.click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(opener).toBeFocused();
});
test("geographic evidence distinguishes listing, marker and unknown values", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .getByRole("button", { name: "Inspect US East · N. Virginia", exact: true })
    .click();
  const panel = page.getByRole("complementary");
  await expect(panel.getByText("Claim-level evidence")).toBeVisible();
  await expect(
    panel.getByText("Approximate regional reference", { exact: true }),
  ).toBeVisible();
  await expect(
    panel.getByText("Unknown operational values", { exact: true }),
  ).toBeVisible();
  await panel
    .getByLabel("Evidence and review details for Public listing")
    .click();
  await expect(panel.getByText("us-east-1", { exact: false })).toBeVisible();
});
test("term explanations preserve route and close back to trigger on desktop and mobile", async ({
  page,
}) => {
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/#impact/1");
    const trigger = page
      .getByRole("button", { name: "Explain PUE", exact: true })
      .first();
    await trigger.click();
    const dialog = page.getByRole("dialog", { name: "PUE" });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("link").first()).toHaveAttribute(
      "href",
      /^https:/,
    );
    await expect(page).toHaveURL(/#impact\/1$/);
    await page.keyboard.press("Escape");
    await expect(trigger).toBeFocused();
    await expect(dialog).not.toBeVisible();
  }
});
test("shared glossary and global search include NVIDIA with sourced explanation", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .getByRole("textbox", { name: "Search the ecosystem" })
    .fill("NVIDIA");
  await page
    .locator(".search-results")
    .getByRole("button", { name: /^NVIDIA/ })
    .click();
  await expect(
    page
      .getByRole("complementary")
      .getByRole("heading", { name: "NVIDIA", exact: true }),
  ).toBeVisible();
  await page
    .getByRole("navigation")
    .getByRole("button", { name: "Glossary", exact: true })
    .click();
  await page.getByRole("textbox", { name: "Search glossary" }).fill("NVIDIA");
  const company = page.locator(".glossary-term").filter({
    has: page.getByRole("heading", { name: "NVIDIA", exact: true }),
  });
  await expect(company).toHaveCount(1);
  await expect(company).toContainText("Company");
});
test("small positive resource results never display literal zero", async ({
  page,
}) => {
  await page.goto("/#impact/1");
  await page.getByLabel("Active users", { exact: false }).fill("1");
  await page
    .getByLabel("Requests per user per day", { exact: false })
    .fill("1");
  for (const strong of await page
    .locator(".impact-results .metric strong")
    .all()) {
    expect((await strong.textContent())?.trim()).not.toMatch(/^0(?:\s|$)/);
  }
});
test("opening a definition preserves journey progress and supports explicit deeper exploration", async ({
  page,
}) => {
  await page.goto("/#journey/1");
  await page.getByRole("slider", { name: "Journey progress" }).fill("15");
  const trigger = page
    .locator(".journey-detail")
    .getByRole("button", { name: /^Explain / })
    .first();
  await trigger.click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await expect(
    page.getByRole("slider", { name: "Journey progress" }),
  ).toHaveValue("15");
  await expect(page).toHaveURL(/#journey\/1$/);
  await trigger.click();
  await page
    .getByRole("dialog")
    .getByRole("button", { name: /^Explore / })
    .click();
  await expect(page).not.toHaveURL(/#journey\/1$/);
});
test("definition cards fit four viewports and close with their button or backdrop", async ({
  page,
}) => {
  for (const [width, height] of [
    [1440, 900],
    [1280, 800],
    [768, 1024],
    [390, 844],
  ]) {
    await page.setViewportSize({ width, height });
    await page.goto("/#world/3");
    const trigger = page
      .getByRole("button", { name: "Explain NVIDIA", exact: true })
      .first();
    await trigger.click();
    const dialog = page.getByRole("dialog", { name: "NVIDIA", exact: true });
    await expect(dialog).toBeVisible();
    const rect = await dialog.boundingBox();
    expect(rect!.x).toBeGreaterThanOrEqual(0);
    expect(rect!.x + rect!.width).toBeLessThanOrEqual(width);
    expect(rect!.y + rect!.height).toBeLessThanOrEqual(height);
    await dialog
      .getByRole("button", { name: "Close explanation of NVIDIA" })
      .click();
    await expect(trigger).toBeFocused();
    await trigger.click();
    await page.mouse.click(2, 2);
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toBeFocused();
  }
});
test("term review exposes scoped verdicts and primary evidence", async ({
  page,
}) => {
  await page.goto("/#impact/1");
  await page
    .getByRole("button", { name: "Explain PUE", exact: true })
    .first()
    .click();
  const dialog = page.getByRole("dialog", { name: "PUE" });
  await dialog.getByText(/Editorial review ·/).click();
  await expect(dialog.getByText(/Agent-assisted source review/)).toBeVisible();
  await expect(dialog.getByText(/definition: Supported/)).toBeVisible();
  await expect(dialog.locator("details a").first()).toHaveAttribute(
    "href",
    /^https:/,
  );
});
