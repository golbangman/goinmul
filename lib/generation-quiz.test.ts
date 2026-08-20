import { describe, expect, it } from "vitest";

import {
  QUESTION_BANK,
  QUIZ_ROUND_SIZE,
  getGenerationTier,
  isCorrectAnswer,
  pickQuizRound,
} from "@/lib/generation-quiz";

describe("isCorrectAnswer", () => {
  it("정답과 정확히 일치하면 정답으로 인정한다", () => {
    expect(isCorrectAnswer("중꺾마", "중꺾마")).toBe(true);
  });

  it("앞뒤 공백은 무시한다", () => {
    expect(isCorrectAnswer("  중꺾마  ", "중꺾마")).toBe(true);
  });

  it("다른 문자열이면 오답으로 처리한다", () => {
    expect(isCorrectAnswer("중꺽마", "중꺾마")).toBe(false);
  });
});

describe("getGenerationTier", () => {
  it.each([
    [0, "화석"],
    [2, "화석"],
    [3, "스핑크스"],
    [5, "스핑크스"],
    [6, "둘리"],
    [8, "둘리"],
    [9, "MZ"],
    [10, "MZ"],
  ])("정답 %i개면 %s로 판정한다", (correctCount, label) => {
    expect(getGenerationTier(correctCount).label).toBe(label);
  });
});

describe("QUESTION_BANK", () => {
  it("문제은행은 20문항이다", () => {
    expect(QUESTION_BANK).toHaveLength(20);
  });

  it("모든 문항의 id가 고유하다", () => {
    const ids = QUESTION_BANK.map((question) => question.id);
    expect(new Set(ids).size).toBe(QUESTION_BANK.length);
  });
});

describe("pickQuizRound", () => {
  it(`문제은행에서 ${QUIZ_ROUND_SIZE}문항을 뽑는다`, () => {
    const round = pickQuizRound();
    expect(round).toHaveLength(QUIZ_ROUND_SIZE);
  });

  it("뽑은 문항은 모두 문제은행에 속하고 중복이 없다", () => {
    const round = pickQuizRound();
    const bankIds = new Set(QUESTION_BANK.map((question) => question.id));

    round.forEach((question) => {
      expect(bankIds.has(question.id)).toBe(true);
    });
    expect(new Set(round.map((question) => question.id)).size).toBe(
      round.length
    );
  });

  it("실행할 때마다 다른 순서나 구성으로 뽑힐 수 있다", () => {
    const rounds = Array.from({ length: 20 }, () =>
      pickQuizRound().map((question) => question.id).join(",")
    );

    expect(new Set(rounds).size).toBeGreaterThan(1);
  });
});
