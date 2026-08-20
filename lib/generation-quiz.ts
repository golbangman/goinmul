export type QuizQuestion = {
  id: string;
  prompt: string;
  answer: string;
};

export const QUIZ_ROUND_SIZE = 10;

export const QUESTION_IMAGE_SRCS: string[] = [
  "/images/0.jpg",
  "/images/1.jpg",
  "/images/2.webp",
  "/images/3.jpg",
  "/images/4.jpg",
  "/images/5.jpeg",
  "/images/6.jpeg",
  "/images/7.jpg",
  "/images/8.jpg",
  "/images/9.jpg",
];

export const QUESTION_BANK: QuizQuestion[] = [
  {
    id: "an-seup",
    prompt: "안구에 습기가 찰 정도로 안타깝고 한심한 상황을 뜻하는 말은?",
    answer: "안습",
  },
  {
    id: "eol-jjang",
    prompt: "얼굴이 매우 잘생기거나 예쁜 사람을 뜻하는 말은?",
    answer: "얼짱",
  },
  {
    id: "teol-dong-saeng",
    prompt: "복슬복슬한 반려동물을 친동생처럼 여겨 부르는 말은?",
    answer: "털동생",
  },
  {
    id: "yeong-keu-keu",
    prompt: "트렌디한 감각과 최신 유행을 통틀어 부르는 말은?",
    answer: "영크크",
  },
  {
    id: "in-ssa",
    prompt: "무리에 잘 어울려 지내는 사람을 뜻하는 인사이더의 줄임말은?",
    answer: "인싸",
  },
  {
    id: "ja-gang-du-cheon",
    prompt: "자존심 강한 두 천재의 대결처럼, 우열을 가리기 힘든 대결을 뜻하는 말은?",
    answer: "자강두천",
  },
  {
    id: "so-hwak-haeng",
    prompt: "일상에서 느끼는 작지만 확실한 행복을 뜻하는 말은?",
    answer: "소확행",
  },
  {
    id: "jon-beo",
    prompt: "힘든 상황에서도 포기하지 않고 끝까지 버틴다는 뜻의 말은?",
    answer: "존버",
  },
  {
    id: "gat-saeng",
    prompt: "부지런하고 계획적으로 알차게 사는 삶의 태도를 뜻하는 말은?",
    answer: "갓생",
  },
  {
    id: "jung-kkeok-ma",
    prompt: "\"중요한 것은 꺾이지 않는 마음\"을 줄인 말로, 실패해도 포기하지 않는 마음가짐을 뜻하는 말은?",
    answer: "중꺾마",
  },
  {
    id: "ke-ba-ke",
    prompt: "정해진 답이 없이 경우에 따라 다르다는 뜻으로 쓰는 말은?",
    answer: "케바케",
  },
  {
    id: "bok-se-pyeon-sal",
    prompt: "\"복잡한 세상 편하게 살자\"를 줄인 말은?",
    answer: "복세편살",
  },
  {
    id: "eok-ten",
    prompt: "무리하게 끌어올린 텐션을 뜻하는 말은?",
    answer: "억텐",
  },
  {
    id: "ping-peu",
    prompt: "검색 한 번이면 될 걸 남에게 자꾸 물어보는 사람을 놀리는 말은?",
    answer: "핑프",
  },
  {
    id: "man-ban-jal-bu",
    prompt: "\"만나서 반가워 잘 부탁해\"를 줄인 인사말은?",
    answer: "만반잘부",
  },
  {
    id: "a-ssa",
    prompt: "무리에 잘 어울리지 못하고 겉도는 사람을 뜻하는 아웃사이더의 줄임말은?",
    answer: "아싸",
  },
  {
    id: "wol-lu",
    prompt: "일은 안 하면서 월급만 받아가는 사람을 놀리는 말은?",
    answer: "월루",
  },
  {
    id: "wabi-sabi",
    prompt: "불완전함, 미완성속에서 발견하는 아름다움을 뜻하는 말은?",
    answer: "와비사비",
  },
  {
    id: "bok-but",
    prompt: "복사해서 그대로 붙여넣는다는 뜻의 말은?",
    answer: "복붙",
  },
  {
    id: "gaen-chun",
    prompt: "\"괜찮아\"를 짧게 줄여 쓰는 말은?",
    answer: "갠춘",
  },
];

export function pickQuizRound(
  bank: QuizQuestion[] = QUESTION_BANK,
  size: number = QUIZ_ROUND_SIZE
): QuizQuestion[] {
  const shuffled = [...bank];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled.slice(0, size);
}

export type GenerationTier = {
  id: string;
  label: string;
  imageSrc: string;
  description: string;
  minCorrect: number;
  maxCorrect: number;
};

export const GENERATION_TIERS: GenerationTier[] = [
  {
    id: "fossil",
    label: "화석",
    imageSrc: "/images/fossil.jpg",
    description: "숨도 쉬지 않는 태고의 존재. 인터넷 세상의 살아있는 귀하신 몸.",
    minCorrect: 0,
    maxCorrect: 2,
  },
  {
    id: "sphinx",
    label: "스핑크스",
    imageSrc: "/images/sphinx.png",
    description: "도무지 속을 알 수 없는 고대의 존재. 가끔 밈을 보면 수수께끼처럼 느껴짐.",
    minCorrect: 3,
    maxCorrect: 5,
  },
  {
    id: "dooly",
    label: "둘리",
    imageSrc: "/images/dooly.webp",
    description: "빙하에서 막 깨어나 세상에 적응 중인 존재. 대충 요즘 유행은 눈치채고 있음.",
    minCorrect: 6,
    maxCorrect: 8,
  },
  {
    id: "mz",
    label: "MZ",
    imageSrc: "/images/mz.jpg",
    description: "트렌드의 최전선에 서 있는 현대 인류. 밈 마스터 단계.",
    minCorrect: 9,
    maxCorrect: 10,
  },
];

export function normalizeAnswer(value: string): string {
  return value.trim();
}

export function isCorrectAnswer(input: string, answer: string): boolean {
  return normalizeAnswer(input) === answer;
}

export function getGenerationTier(correctCount: number): GenerationTier {
  const tier = GENERATION_TIERS.find(
    (candidate) =>
      correctCount >= candidate.minCorrect && correctCount <= candidate.maxCorrect
  );

  if (!tier) {
    throw new Error(`유효하지 않은 정답 개수입니다: ${correctCount}`);
  }

  return tier;
}
