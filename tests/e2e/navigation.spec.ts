import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() =>
    localStorage.setItem("atlas-onboarded", "true"),
  );
});

test("native and exploration Back share one history and forward restores context", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: /^Level 2:/ }).click();
  await page.getByRole("button", { name: /^Level 3:/ }).click();
  await page.goBack();
  await expect(page).toHaveURL(/#world\/2$/);
  await expect(
    page.getByRole("heading", { name: "Every region is a system." }),
  ).toBeVisible();
  await page
    .getByRole("button", { name: "Back in exploration", exact: true })
    .click();
  await expect(page).toHaveURL(/#world\/1$/);
  await expect(
    page.getByRole("heading", { name: "The geography of intelligence" }),
  ).toBeVisible();
  await page.goForward();
  await expect(page).toHaveURL(/#world\/2$/);
  await page.goForward();
  await expect(page).toHaveURL(/#world\/3$/);
});

test("native Back and refresh restore a selected location", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .getByRole("searchbox", { name: "Search map locations" })
    .fill("Virginia");
  await page
    .getByRole("button", { name: "Inspect US East · N. Virginia", exact: true })
    .click();
  await page.getByRole("button", { name: /^Level 2:/ }).click();
  await page.goBack();
  await expect(
    page
      .getByRole("complementary")
      .getByRole("heading", { name: "US East · N. Virginia", exact: true }),
  ).toBeVisible();
  await page.reload();
  await expect(
    page
      .getByRole("complementary")
      .getByRole("heading", { name: "US East · N. Virginia", exact: true }),
  ).toBeVisible();
});

test("direct entry uses semantic parents without adding a browser loop", async ({
  page,
}) => {
  await page.goto("/#world/3");
  await expect(
    page.getByRole("heading", { name: "Where intelligence becomes physical." }),
  ).toBeVisible();
  const entries = await page.evaluate(() => history.length);
  await page
    .getByRole("button", { name: "Back in exploration", exact: true })
    .click();
  await expect(page).toHaveURL(/#world\/2$/);
  await page
    .getByRole("button", { name: "Back in exploration", exact: true })
    .click();
  await expect(page).toHaveURL(/#world\/1$/);
  await page
    .getByRole("button", { name: "Back in exploration", exact: true })
    .click();
  await expect(page).toHaveURL(/#world\/1$/);
  expect(await page.evaluate(() => history.length)).toBe(entries);
});
