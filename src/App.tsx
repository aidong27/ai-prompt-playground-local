import { useEffect, useMemo, useState } from "react";
import { Bot, Plus, ShieldCheck } from "lucide-react";
import { ImportExport } from "./components/ImportExport";
import { PromptEditor } from "./components/PromptEditor";
import { PromptList } from "./components/PromptList";
import { SearchBar } from "./components/SearchBar";
import { StatsPanel } from "./components/StatsPanel";
import { TagFilter } from "./components/TagFilter";
import { TemplateGallery } from "./components/TemplateGallery";
import { ThemeToggle } from "./components/ThemeToggle";
import { VariablePreview } from "./components/VariablePreview";
import {
  copyToClipboard,
  createEmptyDraft,
  createId,
  createPromptFromTemplate,
  draftToPrompt,
  duplicatePrompt,
  filterAndSortPrompts,
  getAllTags,
  promptToDraft,
} from "./lib/promptUtils";
import { loadPrompts, loadTheme, savePrompts, saveTheme } from "./lib/storage";
import { builtInTemplates, getDemoPrompts } from "./lib/templates";
import type {
  PromptDraft,
  PromptFilters,
  PromptItem,
  PromptTemplate,
  ThemeMode,
} from "./types/prompt";

const defaultFilters: PromptFilters = {
  titleQuery: "",
  bodyQuery: "",
  selectedTag: "",
  useCase: "All",
  minRating: 1,
  sortMode: "updated-desc",
};

interface EditorState {
  mode: "create" | "edit";
  draft: PromptDraft;
}

function getInitialTheme(): ThemeMode {
  const savedTheme = loadTheme();

  if (savedTheme) {
    return savedTheme;
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function App() {
  const [prompts, setPrompts] = useState<PromptItem[]>(
    () => loadPrompts() ?? getDemoPrompts(),
  );
  const [filters, setFilters] = useState<PromptFilters>(defaultFilters);
  const [selectedPromptId, setSelectedPromptId] = useState<string | null>(
    () => prompts[0]?.id ?? null,
  );
  const [editorState, setEditorState] = useState<EditorState | null>(null);
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    savePrompts(prompts);
  }, [prompts]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    saveTheme(theme);
  }, [theme]);

  useEffect(() => {
    if (selectedPromptId && prompts.some((prompt) => prompt.id === selectedPromptId)) {
      return;
    }

    setSelectedPromptId(prompts[0]?.id ?? null);
  }, [prompts, selectedPromptId]);

  useEffect(() => {
    if (!notice) {
      return;
    }

    const timeoutId = window.setTimeout(() => setNotice(""), 3200);
    return () => window.clearTimeout(timeoutId);
  }, [notice]);

  const filteredPrompts = useMemo(
    () => filterAndSortPrompts(prompts, filters),
    [prompts, filters],
  );
  const allTags = useMemo(() => getAllTags(prompts), [prompts]);
  const selectedPrompt = useMemo(
    () => prompts.find((prompt) => prompt.id === selectedPromptId) ?? null,
    [prompts, selectedPromptId],
  );
  const previewSource = editorState
    ? {
        title: editorState.draft.title || "Draft prompt",
        content: editorState.draft.content,
      }
    : selectedPrompt
      ? {
          title: selectedPrompt.title,
          content: selectedPrompt.content,
        }
      : null;

  const notify = (message: string) => setNotice(message);

  const handleCopy = async (prompt: PromptItem) => {
    const copied = await copyToClipboard(prompt.content);
    notify(
      copied
        ? `"${prompt.title}" copied.`
        : "Copy failed. Open the prompt and copy the text manually.",
    );
  };

  const handleCopyTemplate = async (template: PromptTemplate) => {
    const copied = await copyToClipboard(template.content);
    notify(
      copied
        ? `"${template.title}" template copied.`
        : "Copy failed. Select the template text manually.",
    );
  };

  const handleSaveDraft = () => {
    if (!editorState) {
      return;
    }

    if (!editorState.draft.title.trim() || !editorState.draft.content.trim()) {
      notify("Title and prompt body are required.");
      return;
    }

    const existingPrompt = editorState.draft.id
      ? prompts.find((prompt) => prompt.id === editorState.draft.id)
      : undefined;
    const savedPrompt = draftToPrompt(editorState.draft, existingPrompt);

    setPrompts((currentPrompts) => {
      if (existingPrompt) {
        return currentPrompts.map((prompt) =>
          prompt.id === savedPrompt.id ? savedPrompt : prompt,
        );
      }

      return [savedPrompt, ...currentPrompts];
    });
    setSelectedPromptId(savedPrompt.id);
    setEditorState(null);
    notify(existingPrompt ? "Prompt updated." : "Prompt created.");
  };

  const handleDuplicate = (prompt: PromptItem) => {
    const duplicatedPrompt = duplicatePrompt(prompt);
    setPrompts((currentPrompts) => [duplicatedPrompt, ...currentPrompts]);
    setSelectedPromptId(duplicatedPrompt.id);
    notify("Prompt duplicated as a new version.");
  };

  const handleDelete = (prompt: PromptItem) => {
    const confirmed = window.confirm(
      `Delete "${prompt.title}" from this browser? This cannot be undone.`,
    );

    if (!confirmed) {
      return;
    }

    setPrompts((currentPrompts) =>
      currentPrompts.filter((currentPrompt) => currentPrompt.id !== prompt.id),
    );
    notify("Prompt deleted.");
  };

  const handleAddTemplate = (template: PromptTemplate) => {
    const prompt = createPromptFromTemplate(template);
    setPrompts((currentPrompts) => [prompt, ...currentPrompts]);
    setSelectedPromptId(prompt.id);
    notify(`Added "${template.title}" to your prompt library.`);
  };

  const handleImport = (importedPrompts: PromptItem[]) => {
    const existingIds = new Set(prompts.map((prompt) => prompt.id));
    const preparedPrompts = importedPrompts.map((prompt) => {
      if (!existingIds.has(prompt.id)) {
        existingIds.add(prompt.id);
        return prompt;
      }

      const nextPrompt = {
        ...prompt,
        id: createId("import"),
        title: `${prompt.title} imported`,
        updatedAt: new Date().toISOString(),
      };
      existingIds.add(nextPrompt.id);
      return nextPrompt;
    });

    setPrompts((currentPrompts) => [...preparedPrompts, ...currentPrompts]);

    if (preparedPrompts[0]) {
      setSelectedPromptId(preparedPrompts[0].id);
    }

    return preparedPrompts.length;
  };

  const handleResetDemoData = () => {
    const confirmed = window.confirm(
      "Reset the library to built-in demo data? Current local prompts will be replaced.",
    );

    if (!confirmed) {
      return;
    }

    const demoPrompts = getDemoPrompts();
    setPrompts(demoPrompts);
    setFilters(defaultFilters);
    setSelectedPromptId(demoPrompts[0]?.id ?? null);
    notify("Demo data restored.");
  };

  return (
    <div className="app">
      <header className="top-nav">
        <div className="brand-lockup">
          <span className="brand-mark">
            <Bot size={22} />
          </span>
          <div>
            <span className="eyebrow">Local-first AI toolbox</span>
            <h1>AI Prompt Playground Local</h1>
          </div>
        </div>
        <div className="top-actions">
          <button
            className="primary-button"
            type="button"
            onClick={() =>
              setEditorState({
                mode: "create",
                draft: createEmptyDraft(),
              })
            }
          >
            <Plus size={18} />
            New Prompt
          </button>
          <ThemeToggle
            theme={theme}
            onToggle={() => setTheme((currentTheme) => (currentTheme === "dark" ? "light" : "dark"))}
          />
        </div>
      </header>

      <section className="privacy-strip" aria-label="Local privacy notice">
        <ShieldCheck size={18} />
        <p>
          All data is saved in this browser's localStorage by default. Nothing is
          uploaded to a server and no external AI API is called automatically.
        </p>
      </section>

      <main className="workspace">
        <aside className="left-rail" aria-label="Search, filters, and import">
          <SearchBar filters={filters} onChange={setFilters} />
          <TagFilter
            tags={allTags}
            filters={filters}
            onChange={setFilters}
            onReset={() => setFilters(defaultFilters)}
          />
          <ImportExport
            prompts={prompts}
            onImport={handleImport}
            onResetDemoData={handleResetDemoData}
          />
        </aside>

        <section className="main-column" aria-label="Prompt library">
          <div className="library-header">
            <div>
              <span className="eyebrow">Prompt library</span>
              <h2>{filteredPrompts.length} matching prompts</h2>
            </div>
            <span className="library-count">{prompts.length} saved locally</span>
          </div>

          <PromptList
            prompts={filteredPrompts}
            selectedPromptId={selectedPromptId}
            isLibraryEmpty={prompts.length === 0}
            onSelect={(prompt) => setSelectedPromptId(prompt.id)}
            onCopy={handleCopy}
            onEdit={(prompt) =>
              setEditorState({
                mode: "edit",
                draft: promptToDraft(prompt),
              })
            }
            onDuplicate={handleDuplicate}
            onDelete={handleDelete}
          />

          <TemplateGallery
            templates={builtInTemplates}
            onAddTemplate={handleAddTemplate}
            onCopyTemplate={handleCopyTemplate}
          />
        </section>

        <aside className="right-rail" aria-label="Variables and stats">
          <VariablePreview source={previewSource} onNotify={notify} />
          <StatsPanel prompts={prompts} />
        </aside>
      </main>

      {editorState ? (
        <PromptEditor
          mode={editorState.mode}
          draft={editorState.draft}
          onDraftChange={(draft) => setEditorState({ ...editorState, draft })}
          onSubmit={handleSaveDraft}
          onCancel={() => setEditorState(null)}
        />
      ) : null}

      {notice ? <div className="toast" role="status">{notice}</div> : null}
    </div>
  );
}

export default App;

