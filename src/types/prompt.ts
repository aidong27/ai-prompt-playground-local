export const USE_CASES = [
  "Codex",
  "ChatGPT",
  "Claude",
  "Gemini",
  "Grok",
  "General",
] as const;

export type UseCase = (typeof USE_CASES)[number];

export interface PromptItem {
  id: string;
  title: string;
  content: string;
  tags: string[];
  useCase: UseCase;
  rating: number;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface PromptDraft {
  id?: string;
  title: string;
  content: string;
  tags: string;
  useCase: UseCase;
  rating: number;
  notes: string;
}

export interface PromptTemplate {
  id: string;
  title: string;
  category: string;
  description: string;
  content: string;
  tags: string[];
  useCase: UseCase;
  rating: number;
  notes?: string;
}

export type ThemeMode = "light" | "dark";

export type SortMode =
  | "updated-desc"
  | "updated-asc"
  | "rating-desc"
  | "rating-asc";

export interface PromptFilters {
  titleQuery: string;
  bodyQuery: string;
  selectedTag: string;
  useCase: "All" | UseCase;
  minRating: number;
  sortMode: SortMode;
}

export interface PromptStats {
  totalPrompts: number;
  tagCount: number;
  averageRating: number;
  latestUpdatedAt: string | null;
}

