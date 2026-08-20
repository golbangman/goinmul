import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test } from "vitest";

import Home from "@/app/page";
import { QUESTION_BANK, QUIZ_ROUND_SIZE } from "@/lib/generation-quiz";

test("홈 화면은 환영 화면을 보여주고, 시작하면 제목과 첫 문제를 보여준다", () => {
  render(<Home />);

  expect(screen.getByAltText("고인물")).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { level: 1, name: "고·인·물" })
  ).toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: "시작하기" }));

  expect(
    screen.getByRole("heading", { level: 1, name: "고·인·물" })
  ).toBeInTheDocument();
  expect(
    screen.getByText(`문제 1 / ${QUIZ_ROUND_SIZE}`)
  ).toBeInTheDocument();

  const prompt = screen.getByTestId("question-prompt").textContent;
  const question = QUESTION_BANK.find((candidate) => candidate.prompt === prompt);
  expect(question).toBeDefined();
  expect(screen.getAllByTestId("answer-box")).toHaveLength(
    question!.answer.length
  );
});
