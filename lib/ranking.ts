export type RankingEntry = {
  name: string;
  correctCount: number;
  tierLabel: string;
  achievedAt: number;
};

const STORAGE_KEY = "goinmul-rankings";

export function loadRankings(): RankingEntry[] {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function sortRankings(entries: RankingEntry[]): RankingEntry[] {
  return [...entries].sort(
    (a, b) => b.correctCount - a.correctCount || a.achievedAt - b.achievedAt
  );
}

export function saveRanking(entry: RankingEntry): RankingEntry[] {
  const updated = sortRankings([...loadRankings(), entry]);

  if (typeof window !== "undefined") {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  }

  return updated;
}
