import { Save, X } from "lucide-react";
import { USE_CASES, type PromptDraft } from "../types/prompt";

interface PromptEditorProps {
  mode: "create" | "edit";
  draft: PromptDraft;
  onDraftChange: (draft: PromptDraft) => void;
  onSubmit: () => void;
  onCancel: () => void;
}

export function PromptEditor({
  mode,
  draft,
  onDraftChange,
  onSubmit,
  onCancel,
}: PromptEditorProps) {
  const updateDraft = <Key extends keyof PromptDraft>(
    key: Key,
    value: PromptDraft[Key],
  ) => {
    onDraftChange({
      ...draft,
      [key]: value,
    });
  };

  return (
    <div className="editor-backdrop" role="presentation">
      <section
        className="editor-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="editor-title"
      >
        <div className="editor-header">
          <div>
            <span className="eyebrow">{mode === "create" ? "New prompt" : "Edit prompt"}</span>
            <h2 id="editor-title">
              {mode === "create" ? "Create a reusable prompt" : "Refine prompt details"}
            </h2>
          </div>
          <button
            className="icon-button"
            type="button"
            onClick={onCancel}
            aria-label="Close editor"
            title="Close"
          >
            <X size={18} />
          </button>
        </div>

        <form
          className="editor-form"
          onSubmit={(event) => {
            event.preventDefault();
            onSubmit();
          }}
        >
          <label className="field-label">
            <span>Title</span>
            <input
              value={draft.title}
              onChange={(event) => updateDraft("title", event.target.value)}
              placeholder="Example: Code review for risky frontend change"
              required
            />
          </label>

          <label className="field-label">
            <span>Prompt body</span>
            <textarea
              value={draft.content}
              onChange={(event) => updateDraft("content", event.target.value)}
              placeholder="Use variables like {{project_name}}, {{tech_stack}}, or {{output_format}}."
              rows={9}
              required
            />
          </label>

          <div className="editor-grid">
            <label className="field-label">
              <span>Tags</span>
              <input
                value={draft.tags}
                onChange={(event) => updateDraft("tags", event.target.value)}
                placeholder="codex, review, ui"
              />
            </label>

            <label className="field-label">
              <span>Use case</span>
              <select
                value={draft.useCase}
                onChange={(event) =>
                  updateDraft("useCase", event.target.value as PromptDraft["useCase"])
                }
              >
                {USE_CASES.map((useCase) => (
                  <option key={useCase} value={useCase}>
                    {useCase}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="field-label rating-field">
            <span>Rating: {draft.rating}</span>
            <input
              type="range"
              min={1}
              max={5}
              step={1}
              value={draft.rating}
              onChange={(event) => updateDraft("rating", Number(event.target.value))}
            />
          </label>

          <label className="field-label">
            <span>Notes</span>
            <textarea
              value={draft.notes}
              onChange={(event) => updateDraft("notes", event.target.value)}
              placeholder="Private reminders, best use cases, or caveats."
              rows={3}
            />
          </label>

          <div className="editor-actions">
            <button className="ghost-button" type="button" onClick={onCancel}>
              Cancel
            </button>
            <button className="primary-button" type="submit">
              <Save size={17} />
              Save prompt
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

