import { USE_CASES, type PromptItem, type UseCase } from "../types/prompt";
import { clampRating, createId, normalizeTags } from "./promptUtils";

export interface ImportValidationResult {
  prompts: PromptItem[];
  invalidCount: number;
  error?: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isUseCase(value: unknown): value is UseCase {
  return typeof value === "string" && USE_CASES.includes(value as UseCase);
}

function stringValue(value: unknown): string | null {
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

function dateValue(value: unknown): string {
  if (typeof value === "string" && !Number.isNaN(Date.parse(value))) {
    return new Date(value).toISOString();
  }

  return new Date().toISOString();
}

function coercePromptItem(value: unknown): PromptItem | null {
  if (!isRecord(value)) {
    return null;
  }

  const title = stringValue(value.title);
  const content = stringValue(value.content);

  if (!title || !content) {
    return null;
  }

  return {
    id: stringValue(value.id) ?? createId("import"),
    title,
    content,
    tags: Array.isArray(value.tags) ? normalizeTags(value.tags) : [],
    useCase: isUseCase(value.useCase) ? value.useCase : "General",
    rating:
      typeof value.rating === "number" && Number.isFinite(value.rating)
        ? clampRating(value.rating)
        : 3,
    notes: typeof value.notes === "string" ? value.notes : undefined,
    createdAt: dateValue(value.createdAt),
    updatedAt: dateValue(value.updatedAt),
  };
}

export function validateImportedPrompts(
  input: unknown,
): ImportValidationResult {
  const source = Array.isArray(input)
    ? input
    : isRecord(input) && Array.isArray(input.prompts)
      ? input.prompts
      : null;

  if (!source) {
    return {
      prompts: [],
      invalidCount: 0,
      error: "Import JSON must be an array or an object with a prompts array.",
    };
  }

  const prompts: PromptItem[] = [];
  let invalidCount = 0;

  for (const item of source) {
    const prompt = coercePromptItem(item);

    if (prompt) {
      prompts.push(prompt);
    } else {
      invalidCount += 1;
    }
  }

  return {
    prompts,
    invalidCount,
    error: prompts.length ? undefined : "No valid prompts were found.",
  };
}

export function isPromptArray(value: unknown): value is PromptItem[] {
  const result = validateImportedPrompts(value);
  return !result.error && result.invalidCount === 0;
}

