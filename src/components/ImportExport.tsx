import { useRef, useState } from "react";
import { Download, FileJson, RotateCcw, Upload } from "lucide-react";
import { validateImportedPrompts } from "../lib/validators";
import type { PromptItem } from "../types/prompt";

interface ImportExportProps {
  prompts: PromptItem[];
  onImport: (prompts: PromptItem[]) => number;
  onResetDemoData: () => void;
}

export function ImportExport({
  prompts,
  onImport,
  onResetDemoData,
}: ImportExportProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [status, setStatus] = useState<string>("");

  const handleExport = () => {
    const payload = {
      version: 1,
      exportedAt: new Date().toISOString(),
      prompts,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `ai-prompt-playground-local-${new Date()
      .toISOString()
      .slice(0, 10)}.json`;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 0);
    setStatus(`Exported ${prompts.length} prompts.`);
  };

  const handleImport = async (file: File | undefined) => {
    if (!file) {
      return;
    }

    try {
      const text = await file.text();
      let parsed: unknown;

      try {
        parsed = JSON.parse(text);
      } catch {
        setStatus("Import failed: the selected file is not valid JSON.");
        return;
      }

      const result = validateImportedPrompts(parsed);

      if (result.error) {
        setStatus(`Import failed: ${result.error}`);
        return;
      }

      const importedCount = onImport(result.prompts);
      const skippedCopy = result.invalidCount
        ? ` Skipped ${result.invalidCount} invalid items.`
        : "";

      setStatus(`Imported ${importedCount} prompts.${skippedCopy}`);
    } catch {
      setStatus("Import failed: the file could not be read.");
    } finally {
      if (inputRef.current) {
        inputRef.current.value = "";
      }
    }
  };

  return (
    <section className="control-block" aria-labelledby="import-export-title">
      <div className="section-heading">
        <FileJson size={18} />
        <h2 id="import-export-title">Import / Export</h2>
      </div>
      <div className="stacked-actions">
        <button className="secondary-button full-width" type="button" onClick={handleExport}>
          <Download size={16} />
          Export JSON
        </button>
        <button
          className="secondary-button full-width"
          type="button"
          onClick={() => inputRef.current?.click()}
        >
          <Upload size={16} />
          Import JSON
        </button>
        <button className="ghost-button full-width" type="button" onClick={onResetDemoData}>
          <RotateCcw size={16} />
          Reset Demo Data
        </button>
      </div>
      <input
        ref={inputRef}
        className="visually-hidden"
        type="file"
        accept="application/json,.json"
        onChange={(event) => handleImport(event.target.files?.[0])}
      />
      {status ? <p className="status-copy">{status}</p> : null}
    </section>
  );
}

