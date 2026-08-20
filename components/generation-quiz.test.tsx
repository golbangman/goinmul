import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";

import { GenerationQuiz } from "@/components/generation-quiz";
import { QUESTION_BANK, QUIZ_ROUND_SIZE } from "@/lib/generation-quiz";

beforeEach(() => {
  window.localStorage.clear();
});

function startGame(name?: string) {
  render(<GenerationQuiz />);

  if (name) {
    fireEvent.change(screen.getByRole("textbox", { name: "이름 입력" }), {
      target: { value: name },
    });
  }

  fireEvent.click(screen.getByRole("button", { name: "시작하기" }));
}

function currentAnswer(): string {
  const prompt = screen.getByTestId("question-prompt").textContent;
  const question = QUESTION_BANK.find((candidate) => candidate.prompt === prompt);

  if (!question) {
    throw new Error(`문제은행에서 찾을 수 없는 문제입니다: ${prompt}`);
  }

  return question.answer;
}

function answerAll(correctIndexes: Set<number>) {
  for (let index = 0; index < QUIZ_ROUND_SIZE; index++) {
    const input = screen.getByRole("textbox", { name: "정답 입력" });
    const value = correctIndexes.has(index)
      ? currentAnswer()
      : "오답이므로절대일치하지않음";

    fireEvent.change(input, { target: { value } });
    fireEvent.click(screen.getByRole("button", { name: "확인" }));
    fireEvent.click(screen.getByRole("button", { name: "다음 문제" }));
  }
}

describe("GenerationQuiz", () => {
  it("첫 화면에는 환영 이미지와 이름 입력창을 보여준다", () => {
    render(<GenerationQuiz />);

    expect(screen.getByAltText("고인물")).toBeInTheDocument();
    expect(
      screen.getByRole("textbox", { name: "이름 입력" })
    ).toBeInTheDocument();
  });

  it("시작하기를 누르면 첫 문제로 이동한다", () => {
    startGame();

    const answerLength = currentAnswer().length;
    expect(screen.getAllByTestId("answer-box")).toHaveLength(answerLength);
  });

  it("확인을 누르면 정답 여부와 함께 정답을 알려준다", () => {
    startGame();

    const answer = currentAnswer();
    const input = screen.getByRole("textbox", { name: "정답 입력" });
    fireEvent.change(input, { target: { value: "오답" } });
    fireEvent.click(screen.getByRole("button", { name: "확인" }));

    expect(
      screen.getByText(`아쉬워요, 정답은 '${answer}'예요`)
    ).toBeInTheDocument();
  });

  it("9문제를 맞히면 MZ 세대로 판정하고 이름과 랭킹을 보여준다", () => {
    startGame("테스터");

    const correctIndexes = new Set(
      Array.from({ length: QUIZ_ROUND_SIZE }, (_, index) => index).filter(
        (index) => index !== 0
      )
    );
    answerAll(correctIndexes);

    expect(screen.getByRole("heading", { name: "[MZ]" })).toBeInTheDocument();
    expect(
      screen.getByText(new RegExp(`9개 / ${QUIZ_ROUND_SIZE}개 정답`))
    ).toBeInTheDocument();
    expect(screen.getByText("게임 랭킹")).toBeInTheDocument();
    expect(screen.getByText(/1위 테스터/)).toBeInTheDocument();
  });

  it("모두 오답이면 화석 세대로 판정한다", () => {
    startGame();

    answerAll(new Set());

    expect(screen.getByRole("heading", { name: "[화석]" })).toBeInTheDocument();
  });

  it("처음으로를 누르면 랜딩 화면으로 돌아간다", () => {
    startGame("테스터");

    answerAll(
      new Set(Array.from({ length: QUIZ_ROUND_SIZE }, (_, index) => index))
    );
    fireEvent.click(screen.getByRole("button", { name: "처음으로" }));

    expect(screen.getByAltText("고인물")).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: "이름 입력" })).toHaveValue("");
  });
});
