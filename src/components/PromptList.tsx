import { Inbox, SearchX } from "lucide-react";
import { PromptCard } from "./PromptCard";
import type { PromptItem } from "../types/prompt";

interface PromptListProps {
  prompts: PromptItem[];
  selectedPromptId: string | null;
  isLibraryEmpty: boolean;
  onSelect: (prompt: PromptItem) => void;
  onCopy: (prompt: PromptItem) => void;
  onEdit: (prompt: PromptItem) => void;
  onDuplicate: (prompt: PromptItem) => void;
  onDelete: (prompt: PromptItem) => void;
}

export function PromptList({
  prompts,
  selectedPromptId,
  isLibraryEmpty,
  onSelect,
  onCopy,
  onEdit,
  onDuplicate,
  onDelete,
}: PromptListProps) {
  if (prompts.length === 0) {
    return (
      <div className="empty-state">
        {isLibraryEmpty ? <Inbox size={34} /> : <SearchX size={34} />}
        <h2>{isLibraryEmpty ? "Start your local prompt library" : "No matching prompts"}</h2>
        <p>
          {isLibraryEmpty
            ? "Use a built-in template or create a prompt from scratch. Your data stays in this browser."
            : "Try a wider search, remove a tag filter, or lower the rating threshold."}
        </p>
      </div>
    );
  }

  return (
    <div className="prompt-list" aria-label="Prompt list">
      {prompts.map((prompt) => (
        <PromptCard
          key={prompt.id}
          prompt={prompt}
          isSelected={prompt.id === selectedPromptId}
          onSelect={onSelect}
          onCopy={onCopy}
          onEdit={onEdit}
          onDuplicate={onDuplicate}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

