import type { PromptItem, ThemeMode } from "../types/prompt";
import { validateImportedPrompts } from "./validators";

const PROMPTS_KEY = "ai-prompt-playground-local.prompts.v1";
const THEME_KEY = "ai-prompt-playground-local.theme";

export function loadPrompts(): PromptItem[] | null {
  const rawValue = localStorage.getItem(PROMPTS_KEY);

  if (rawValue === null) {
    return null;
  }

  try {
    const parsed: unknown = JSON.parse(rawValue);
    const result = validateImportedPrompts(parsed);

    if (result.error) {
      return null;
    }

    return result.prompts;
  } catch {
    return null;
  }
}

export function savePrompts(prompts: PromptItem[]): void {
  localStorage.setItem(PROMPTS_KEY, JSON.stringify(prompts));
}

export function loadTheme(): ThemeMode | null {
  const theme = localStorage.getItem(THEME_KEY);
  return theme === "light" || theme === "dark" ? theme : null;
}

export function saveTheme(theme: ThemeMode): void {
  localStorage.setItem(THEME_KEY, theme);
}

