import { expect, test } from "@playwright/test";
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() =>
    localStorage.setItem("atlas-onboarded", "true"),
  );
});
test("world map selection, layers and semantic depth", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "The geography of intelligence" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Zoom in map", exact: true }).click();
  await expect(page.getByText(/14 curated locations · 1.4/)).toBeVisible();
  await page.getByRole("button", { name: "Reset map view" }).click();
  await page.getByRole("checkbox", { name: "Cloud regions" }).uncheck();
  await expect(page.getByText(/3 curated locations/)).toBeVisible();
  await page.getByRole("checkbox", { name: "Cloud regions" }).check();
  await page
    .getByRole("searchbox", { name: "Search map locations" })
    .fill("Virginia");
  await expect(page.getByText(/1 curated locations/)).toBeVisible();
  await page
    .getByRole("button", { name: "Inspect US East · N. Virginia", exact: true })
    .click();
  await expect(
    page
      .getByRole("complementary")
      .getByRole("heading", { name: "US East · N. Virginia" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Switch to technical mode" }).click();
  await expect(
    page.getByRole("button", { name: "Switch to beginner mode" }),
  ).toBeVisible();
  for (const [level, title] of [
    [2, "Every region is a system."],
    [3, "Where intelligence becomes physical."],
    [4, "Many processors. One workload."],
    [5, "Inside the engine of AI."],
  ] as const) {
    await page
      .getByRole("button", { name: new RegExp(`^Level ${level}:`) })
      .click();
    await expect(page.getByRole("heading", { name: title })).toBeVisible();
  }
  await page
    .getByRole("button", { name: "Inspect Matrix compute units", exact: true })
    .click();
  await expect(
    page
      .getByRole("complementary")
      .getByRole("heading", { name: "Matrix compute units" }),
  ).toBeVisible();
  await page
    .getByRole("button", { name: "Level 6: Transformer", exact: true })
    .click();
  await expect(
    page.getByRole("heading", { name: /Inside the model/i }),
  ).toBeVisible();
  await page
    .getByRole("button", { name: "Level 7: Mathematics", exact: true })
    .click();
  await expect(
    page.getByRole("heading", { name: /Matrix multiplication/i }),
  ).toBeVisible();
  expect(errors).toEqual([]);
});
test("prompt playback and reference modes", async ({ page }) => {
  await page.goto("/#journey/1");
  await expect(
    page.getByRole("heading", { name: "Follow a prompt", exact: true }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Next →", exact: true }).click();
  await expect(
    page.getByRole("slider", { name: "Journey progress" }),
  ).toHaveValue("1");
  await page.getByRole("button", { name: "Play journey", exact: true }).click();
  await expect(
    page.getByRole("button", { name: "Pause", exact: true }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Pause", exact: true }).click();
  await page.getByRole("button", { name: "Restart", exact: true }).click();
  await expect(
    page.getByRole("slider", { name: "Journey progress" }),
  ).toHaveValue("0");
  await page.getByRole("slider", { name: "Journey progress" }).fill("20");
  await expect(
    page.getByRole("button", { name: "Play again", exact: true }),
  ).toBeVisible();
  for (const mode of [
    "Training vs. Inference",
    "AI Supply Chain",
    "Glossary",
  ]) {
    await page
      .getByRole("navigation", { name: "Main navigation" })
      .getByRole("button", { name: mode, exact: true })
      .click();
    await expect(page.locator("main h1")).toBeVisible();
  }
});
test("mathematical inputs and impact recalculate", async ({ page }) => {
  await page.goto("/#model/7");
  await expect(
    page.getByRole("heading", { name: /Matrix multiplication/ }),
  ).toBeVisible();
  const matrix = page.locator(".matrix input").first();
  await matrix.fill("2");
  await expect(page.locator(".matrix output").first()).toHaveText("6");
  await page
    .getByRole("navigation", { name: "Main navigation" })
    .getByRole("button", { name: "Resources & Impact", exact: true })
    .click();
  await expect(page.locator(".impact-results")).toBeVisible();
  const first = page.locator(".impact-results .metric strong").first();
  const before = await first.textContent();
  const users = page.locator(".impact-controls input").first();
  await users.fill("20000");
  await expect(first).not.toHaveText(before!);
});
test("all four viewports remain usable and screenshots capture actual app", async ({
  page,
}) => {
  for (const [width, height, name] of [
    [1440, 900, "desktop"],
    [1280, 800, "laptop"],
    [768, 1024, "tablet"],
    [390, 844, "mobile"],
  ] as const) {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await expect(
      page.getByRole("heading", { name: "The geography of intelligence" }),
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Zoom in map" }),
    ).toBeVisible();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    await page.screenshot({ path: `docs/screenshots/world-${name}.png` });
    if (width === 390) {
      await expect(page.getByRole("complementary")).not.toBeVisible();
      await page.getByRole("button", { name: "Toggle navigation" }).click();
      await page
        .getByRole("navigation")
        .getByRole("button", { name: "Follow a Prompt", exact: true })
        .click();
      await expect(
        page.getByRole("heading", { name: "Follow a prompt", exact: true }),
      ).toBeVisible();
    }
  }
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/#world/3");
  await expect(
    page.getByRole("heading", { name: "Where intelligence becomes physical." }),
  ).toBeVisible();
  await page.screenshot({ path: "docs/screenshots/data-center.png" });
  await page.goto("/#journey/1");
  await expect(
    page.getByRole("heading", { name: "Follow a prompt", exact: true }),
  ).toBeVisible();
  await page.screenshot({ path: "docs/screenshots/prompt-journey.png" });
});
test("offline startup, search, deep links and mobile secondary views", async ({
  page,
}) => {
  await page.route(/^https?:\/\/(?!localhost:3005)/, (route) => route.abort());
  await page.goto("/");
  await page
    .getByRole("textbox", { name: "Search the ecosystem" })
    .fill("Frankfurt");
  await page.locator(".search-results button").first().click();
  await expect(
    page
      .getByRole("complementary")
      .getByRole("heading", { name: "Europe · Frankfurt", exact: true }),
  ).toBeVisible();
  await page
    .getByRole("button", { name: "About the project", exact: true })
    .click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).not.toBeVisible();
  await page.goto("/#world/7");
  await expect(
    page.getByRole("heading", { name: "Matrix multiplication" }),
  ).toBeVisible();
  await page.setViewportSize({ width: 390, height: 844 });
  const closePanel = page.getByRole("button", {
    name: "Close information panel",
  });
  if (await closePanel.isVisible()) await closePanel.click();
  for (const mode of [
    "model/7",
    "impact/1",
    "training/1",
    "supply/1",
    "glossary/1",
  ]) {
    await page.goto("/#" + mode);
    await expect(page.locator("main h1")).toBeVisible();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    await page.screenshot({
      path: `docs/screenshots/${mode.replace("/", "-")}-mobile.png`,
    });
  }
});
