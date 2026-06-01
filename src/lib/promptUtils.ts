import type {
  PromptDraft,
  PromptFilters,
  PromptItem,
  PromptStats,
  PromptTemplate,
} from "../types/prompt";

const VARIABLE_PATTERN = /{{\s*([a-zA-Z0-9_.-]+)\s*}}/g;

export function createId(prefix = "prompt"): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return `${prefix}-${crypto.randomUUID()}`;
  }

  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function normalizeTags(tags: string | string[]): string[] {
  const source = Array.isArray(tags) ? tags : tags.split(",");

  return Array.from(
    new Set(
      source
        .map((tag) => tag.trim().toLowerCase())
        .filter(Boolean),
    ),
  );
}

export function createEmptyDraft(): PromptDraft {
  return {
    title: "",
    content: "",
    tags: "",
    useCase: "General",
    rating: 3,
    notes: "",
  };
}

export function promptToDraft(prompt: PromptItem): PromptDraft {
  return {
    id: prompt.id,
    title: prompt.title,
    content: prompt.content,
    tags: prompt.tags.join(", "),
    useCase: prompt.useCase,
    rating: prompt.rating,
    notes: prompt.notes ?? "",
  };
}

export function draftToPrompt(
  draft: PromptDraft,
  existingPrompt?: PromptItem,
): PromptItem {
  const now = new Date().toISOString();

  return {
    id: existingPrompt?.id ?? draft.id ?? createId(),
    title: draft.title.trim(),
    content: draft.content.trim(),
    tags: normalizeTags(draft.tags),
    useCase: draft.useCase,
    rating: clampRating(draft.rating),
    notes: draft.notes.trim() || undefined,
    createdAt: existingPrompt?.createdAt ?? now,
    updatedAt: now,
  };
}

export function createPromptFromTemplate(template: PromptTemplate): PromptItem {
  const now = new Date().toISOString();

  return {
    id: createId("template"),
    title: template.title,
    content: template.content,
    tags: template.tags,
    useCase: template.useCase,
    rating: template.rating,
    notes: template.notes,
    createdAt: now,
    updatedAt: now,
  };
}

export function duplicatePrompt(prompt: PromptItem): PromptItem {
  const now = new Date().toISOString();

  return {
    ...prompt,
    id: createId("duplicate"),
    title: `${prompt.title} v2`,
    createdAt: now,
    updatedAt: now,
  };
}

export function extractVariables(content: string): string[] {
  const variables = new Set<string>();
  let match: RegExpExecArray | null;
  VARIABLE_PATTERN.lastIndex = 0;

  while ((match = VARIABLE_PATTERN.exec(content)) !== null) {
    variables.add(match[1]);
  }

  return Array.from(variables);
}

export function replaceVariables(
  content: string,
  values: Record<string, string>,
): string {
  return content.replace(VARIABLE_PATTERN, (_match, variableName: string) => {
    const value = values[variableName]?.trim();
    return value ? value : `{{${variableName}}}`;
  });
}

export function getPromptPreview(content: string, maxLength = 180): string {
  const normalized = content.replace(/\s+/g, " ").trim();

  if (normalized.length <= maxLength) {
    return normalized;
  }

  return `${normalized.slice(0, maxLength - 1)}...`;
}

export function filterAndSortPrompts(
  prompts: PromptItem[],
  filters: PromptFilters,
): PromptItem[] {
  const titleQuery = filters.titleQuery.trim().toLowerCase();
  const bodyQuery = filters.bodyQuery.trim().toLowerCase();

  return prompts
    .filter((prompt) => {
      const titleMatches =
        !titleQuery || prompt.title.toLowerCase().includes(titleQuery);
      const bodyMatches =
        !bodyQuery || prompt.content.toLowerCase().includes(bodyQuery);
      const tagMatches =
        !filters.selectedTag || prompt.tags.includes(filters.selectedTag);
      const useCaseMatches =
        filters.useCase === "All" || prompt.useCase === filters.useCase;
      const ratingMatches = prompt.rating >= filters.minRating;

      return (
        titleMatches &&
        bodyMatches &&
        tagMatches &&
        useCaseMatches &&
        ratingMatches
      );
    })
    .sort((a, b) => {
      switch (filters.sortMode) {
        case "updated-asc":
          return Date.parse(a.updatedAt) - Date.parse(b.updatedAt);
        case "rating-desc":
          return b.rating - a.rating || Date.parse(b.updatedAt) - Date.parse(a.updatedAt);
        case "rating-asc":
          return a.rating - b.rating || Date.parse(b.updatedAt) - Date.parse(a.updatedAt);
        case "updated-desc":
        default:
          return Date.parse(b.updatedAt) - Date.parse(a.updatedAt);
      }
    });
}

export function calculateStats(prompts: PromptItem[]): PromptStats {
  const tagSet = new Set(prompts.flatMap((prompt) => prompt.tags));
  const totalRating = prompts.reduce((sum, prompt) => sum + prompt.rating, 0);
  const latestUpdatedAt = prompts.reduce<string | null>((latest, prompt) => {
    if (!latest || Date.parse(prompt.updatedAt) > Date.parse(latest)) {
      return prompt.updatedAt;
    }

    return latest;
  }, null);

  return {
    totalPrompts: prompts.length,
    tagCount: tagSet.size,
    averageRating: prompts.length ? totalRating / prompts.length : 0,
    latestUpdatedAt,
  };
}

export function getAllTags(prompts: PromptItem[]): string[] {
  return Array.from(new Set(prompts.flatMap((prompt) => prompt.tags))).sort();
}

export function formatDate(value: string | null): string {
  if (!value) {
    return "Never";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Unknown";
  }

  return new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export async function copyToClipboard(text: string): Promise<boolean> {
  if (!text.trim()) {
    return false;
  }

  try {
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall back to the legacy copy path below.
  }

  try {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    textArea.setAttribute("readonly", "true");
    textArea.style.position = "fixed";
    textArea.style.opacity = "0";
    document.body.appendChild(textArea);
    textArea.select();
    const copied = document.execCommand("copy");
    document.body.removeChild(textArea);
    return copied;
  } catch {
    return false;
  }
}

export function clampRating(value: number): number {
  return Math.min(5, Math.max(1, Math.round(value)));
}
