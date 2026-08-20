import { expect, test } from "@playwright/test";

test("퀴즈 페이지가 열리고 환영 화면에서 시작하면 첫 문제가 보인다", async ({
  page,
}) => {
  await page.goto("/");

  await expect(page).toHaveTitle("고인물");
  await expect(page.getByText("너는 누구세요?")).toBeVisible();
  await expect(
    page.getByRole("heading", { level: 1, name: "고 · 인 · 물" })
  ).toBeVisible();

  await page.getByRole("button", { name: "시작하기" }).click();

  await expect(
    page.getByRole("heading", { level: 1, name: "고 · 인 · 물" })
  ).toBeVisible();
  await expect(page.getByText("문제 1 / 10")).toBeVisible();
});
