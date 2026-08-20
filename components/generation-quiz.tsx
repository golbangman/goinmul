"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  QUESTION_BANK,
  QUESTION_IMAGE_SRCS,
  QUIZ_ROUND_SIZE,
  getGenerationTier,
  isCorrectAnswer,
  pickQuizRound,
} from "@/lib/generation-quiz";
import { saveRanking, type RankingEntry } from "@/lib/ranking";

type Phase = "landing" | "quiz" | "result";

const RANKING_DISPLAY_LIMIT = 10;

function splitIntoTwoSentences(text: string): [string, string] {
  const splitIndex = text.indexOf(". ");

  if (splitIndex === -1) {
    return [text, ""];
  }

  return [text.slice(0, splitIndex + 1), text.slice(splitIndex + 2)];
}

function QuizHeader() {
  return (
    <div className="flex flex-col items-center gap-2 text-center">
      <h1 className="flex items-center justify-center gap-3 text-7xl font-black text-foreground">
        <span>고</span>
        <span className="text-5xl">·</span>
        <span>인</span>
        <span className="text-5xl">·</span>
        <span>물</span>
      </h1>
      <p className="text-muted-foreground">
        세상엔 최선을 다해도 안되는게 있단다 !!
      </p>
    </div>
  );
}

export function GenerationQuiz() {
  const [phase, setPhase] = useState<Phase>("landing");
  const [playerName, setPlayerName] = useState("");
  const [questions, setQuestions] = useState<typeof QUESTION_BANK>(() =>
    QUESTION_BANK.slice(0, QUIZ_ROUND_SIZE)
  );
  const [questionIndex, setQuestionIndex] = useState(0);
  const [inputValue, setInputValue] = useState("");
  const [correctCount, setCorrectCount] = useState(0);
  const [isChecked, setIsChecked] = useState(false);
  const [rankings, setRankings] = useState<RankingEntry[]>([]);
  const [currentEntryId, setCurrentEntryId] = useState<number | null>(null);
  const hasSavedResultRef = useRef(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Reshuffle only after mount so the server-rendered and hydration passes match;
    // the random round is applied client-side right after.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setQuestions(pickQuizRound());
  }, []);

  const currentQuestion = questions[questionIndex];
  const isLastQuestion = questionIndex === questions.length - 1;
  const isCorrect = isChecked && isCorrectAnswer(inputValue, currentQuestion.answer);

  useEffect(() => {
    if (!isChecked) {
      inputRef.current?.focus();
    }
  }, [questionIndex, isChecked]);

  useEffect(() => {
    if (phase !== "result" || hasSavedResultRef.current) {
      return;
    }
    hasSavedResultRef.current = true;

    const tier = getGenerationTier(correctCount);
    const achievedAt = Date.now();
    const updated = saveRanking({
      name: playerName.trim() || "익명 고인물",
      correctCount,
      tierLabel: tier.label,
      achievedAt,
    });

    setRankings(updated);
    setCurrentEntryId(achievedAt);
  }, [phase, correctCount, playerName]);

  function handleStart(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPhase("quiz");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!isChecked) {
      if (isCorrectAnswer(inputValue, currentQuestion.answer)) {
        setCorrectCount((count) => count + 1);
      }
      setIsChecked(true);
      return;
    }

    setInputValue("");
    setIsChecked(false);

    if (isLastQuestion) {
      setPhase("result");
    } else {
      setQuestionIndex((index) => index + 1);
    }
  }

  function handleReturnToLanding() {
    hasSavedResultRef.current = false;
    setPhase("landing");
    setPlayerName("");
    setQuestions(pickQuizRound());
    setQuestionIndex(0);
    setInputValue("");
    setCorrectCount(0);
    setIsChecked(false);
  }

  if (phase === "landing") {
    return (
      <>
        <QuizHeader />
        <form
          onSubmit={handleStart}
          className="flex w-full max-w-md flex-col items-center gap-6 text-center"
        >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/daemoon.jpg"
          alt="고인물"
          className="w-96 max-w-full rounded-2xl object-contain"
        />
        <h2 className="text-3xl font-black text-foreground">
          너는 누구세요?
        </h2>
        <input
          value={playerName}
          onChange={(event) => setPlayerName(event.target.value)}
          placeholder="이름을 입력하세요"
          aria-label="이름 입력"
          className="w-full max-w-xs rounded-md border border-border bg-background px-3 py-2 text-center text-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        />
        <Button type="submit">시작하기</Button>
        </form>
      </>
    );
  }

  if (phase === "result") {
    const tier = getGenerationTier(correctCount);
    const [firstSentence, secondSentence] = splitIntoTwoSentences(
      tier.description
    );

    return (
      <>
        <QuizHeader />
        <div className="flex w-full max-w-md flex-col items-center gap-6 text-center">
        <p className="text-sm text-muted-foreground">
          {playerName.trim() || "익명 고인물"}님의 결과 · {correctCount}개 /{" "}
          {questions.length}개 정답
        </p>
        <div className="flex w-full flex-col items-center gap-3 rounded-2xl border border-border bg-card p-8 text-card-foreground shadow-xs">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={tier.imageSrc}
            alt={tier.label}
            className="max-h-64 w-auto max-w-full rounded-xl object-contain"
          />
          <h2 className="text-2xl font-bold">[{tier.label}]</h2>
          <p className="text-muted-foreground break-keep">
            {firstSentence}
            {secondSentence && (
              <>
                <br />
                {secondSentence}
              </>
            )}
          </p>
        </div>
        <div className="w-full rounded-2xl border border-border bg-card p-6 text-card-foreground">
          <h3 className="mb-3 text-lg font-bold">게임 랭킹</h3>
          <ol className="flex flex-col gap-2 text-sm">
            {rankings.slice(0, RANKING_DISPLAY_LIMIT).map((entry, index) => (
              <li
                key={entry.achievedAt}
                className={cn(
                  "flex items-center justify-between gap-2 rounded-md px-3 py-2",
                  entry.achievedAt === currentEntryId
                    ? "bg-primary/10 font-bold"
                    : "bg-muted/40"
                )}
              >
                <span>
                  {index + 1}위 {entry.name}
                </span>
                <span>
                  [{entry.tierLabel}] {entry.correctCount}개
                </span>
              </li>
            ))}
          </ol>
        </div>
        <Button onClick={handleReturnToLanding}>처음으로</Button>
        </div>
      </>
    );
  }

  return (
    <>
      <QuizHeader />
      <form
        onSubmit={handleSubmit}
        className="flex w-full max-w-md flex-col items-center gap-6 text-center"
      >
      <div className="h-[27rem] w-[27rem] max-w-full overflow-hidden bg-background">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={QUESTION_IMAGE_SRCS[questionIndex]}
          alt={`문제 ${questionIndex + 1} 삽화`}
          className="h-full w-full object-contain"
        />
      </div>
      <p className="text-sm text-muted-foreground">
        문제 {questionIndex + 1} / {questions.length}
      </p>
      <p
        data-testid="question-prompt"
        className="text-lg font-medium text-foreground break-keep text-balance"
      >
        {currentQuestion.prompt}
      </p>
      <div
        className="relative flex justify-center gap-2"
        onClick={() => inputRef.current?.focus()}
      >
        {Array.from({ length: currentQuestion.answer.length }).map((_, index) => (
          <div
            key={index}
            data-testid="answer-box"
            className={cn(
              "flex h-12 w-12 items-center justify-center rounded-md border-2 text-xl font-bold text-foreground",
              !isChecked && "border-border",
              isChecked && isCorrect && "border-emerald-500",
              isChecked && !isCorrect && "border-destructive"
            )}
          >
            {inputValue[index] ?? ""}
          </div>
        ))}
        <input
          ref={inputRef}
          autoFocus
          value={inputValue}
          onChange={(event) => setInputValue(event.target.value)}
          maxLength={currentQuestion.answer.length}
          readOnly={isChecked}
          aria-label="정답 입력"
          className="absolute inset-0 h-full w-full cursor-default opacity-0"
        />
      </div>
      <p className="h-5 text-sm">
        {isChecked &&
          (isCorrect ? (
            <span className="text-emerald-600">정답이에요! 🎉</span>
          ) : (
            <span className="text-destructive">
              아쉬워요, 정답은 &apos;{currentQuestion.answer}&apos;예요
            </span>
          ))}
      </p>
      <Button type="submit">{isChecked ? "다음 문제" : "확인"}</Button>
      </form>
    </>
  );
}
