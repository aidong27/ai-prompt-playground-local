import {
  Clipboard,
  CopyPlus,
  Pencil,
  Star,
  Tags,
  Trash2,
} from "lucide-react";
import type { MouseEvent } from "react";
import { formatDate, getPromptPreview } from "../lib/promptUtils";
import type { PromptItem } from "../types/prompt";

interface PromptCardProps {
  prompt: PromptItem;
  isSelected: boolean;
  onSelect: (prompt: PromptItem) => void;
  onCopy: (prompt: PromptItem) => void;
  onEdit: (prompt: PromptItem) => void;
  onDuplicate: (prompt: PromptItem) => void;
  onDelete: (prompt: PromptItem) => void;
}

export function PromptCard({
  prompt,
  isSelected,
  onSelect,
  onCopy,
  onEdit,
  onDuplicate,
  onDelete,
}: PromptCardProps) {
  const stopAndRun =
    (action: (prompt: PromptItem) => void) =>
    (event: MouseEvent<HTMLButtonElement>) => {
      event.stopPropagation();
      action(prompt);
    };

  return (
    <article
      className={`prompt-card ${isSelected ? "selected" : ""}`}
      onClick={() => onSelect(prompt)}
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onSelect(prompt);
        }
      }}
      aria-label={`Select ${prompt.title}`}
    >
      <div className="card-topline">
        <span className="use-case-pill">{prompt.useCase}</span>
        <span className="updated-at">{formatDate(prompt.updatedAt)}</span>
      </div>

      <h3>{prompt.title}</h3>
      <p>{getPromptPreview(prompt.content)}</p>

      <div className="tag-row" aria-label="Tags">
        <Tags size={14} />
        {prompt.tags.length ? (
          prompt.tags.map((tag) => <span key={tag}>{tag}</span>)
        ) : (
          <span>untagged</span>
        )}
      </div>

      <div className="card-footer">
        <div className="rating-row" aria-label={`Rating ${prompt.rating} of 5`}>
          {Array.from({ length: 5 }, (_, index) => (
            <Star
              key={index}
              size={15}
              className={index < prompt.rating ? "star filled" : "star"}
            />
          ))}
        </div>
        <div className="card-actions" aria-label="Prompt actions">
          <button
            className="icon-button compact"
            type="button"
            onClick={stopAndRun(onCopy)}
            aria-label={`Copy ${prompt.title}`}
            title="Copy"
          >
            <Clipboard size={16} />
          </button>
          <button
            className="icon-button compact"
            type="button"
            onClick={stopAndRun(onEdit)}
            aria-label={`Edit ${prompt.title}`}
            title="Edit"
          >
            <Pencil size={16} />
          </button>
          <button
            className="icon-button compact"
            type="button"
            onClick={stopAndRun(onDuplicate)}
            aria-label={`Duplicate ${prompt.title}`}
            title="Duplicate"
          >
            <CopyPlus size={16} />
          </button>
          <button
            className="icon-button compact danger"
            type="button"
            onClick={stopAndRun(onDelete)}
            aria-label={`Delete ${prompt.title}`}
            title="Delete"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </article>
  );
}
