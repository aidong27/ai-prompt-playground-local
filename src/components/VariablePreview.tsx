import { useEffect, useMemo, useState } from "react";
import { Clipboard, FileText, WandSparkles } from "lucide-react";
import {
  copyToClipboard,
  extractVariables,
  replaceVariables,
} from "../lib/promptUtils";

interface PreviewSource {
  title: string;
  content: string;
}

interface VariablePreviewProps {
  source: PreviewSource | null;
  onNotify: (message: string) => void;
}

export function VariablePreview({ source, onNotify }: VariablePreviewProps) {
  const variables = useMemo(
    () => extractVariables(source?.content ?? ""),
    [source?.content],
  );
  const [values, setValues] = useState<Record<string, string>>({});

  useEffect(() => {
    setValues((currentValues) => {
      const nextValues: Record<string, string> = {};

      for (const variable of variables) {
        nextValues[variable] = currentValues[variable] ?? "";
      }

      return nextValues;
    });
  }, [variables]);

  const finalPrompt = useMemo(
    () => replaceVariables(source?.content ?? "", values),
    [source?.content, values],
  );

  const handleCopy = async () => {
    const copied = await copyToClipboard(finalPrompt);
    onNotify(
      copied
        ? "Final prompt copied."
        : "Copy failed. Select the preview text and copy it manually.",
    );
  };

  return (
    <section className="side-panel" aria-labelledby="variables-title">
      <div className="section-heading">
        <WandSparkles size={18} />
        <h2 id="variables-title">Variable Preview</h2>
      </div>

      {source ? (
        <>
          <div className="preview-source">
            <FileText size={16} />
            <span>{source.title || "Untitled prompt"}</span>
          </div>

          {variables.length > 0 ? (
            <div className="variable-form">
              {variables.map((variable) => (
                <label key={variable} className="field-label">
                  <span>{variable}</span>
                  <input
                    value={values[variable] ?? ""}
                    onChange={(event) =>
                      setValues((currentValues) => ({
                        ...currentValues,
                        [variable]: event.target.value,
                      }))
                    }
                    placeholder={`Value for ${variable}`}
                  />
                </label>
              ))}
            </div>
          ) : (
            <p className="muted-copy">
              This prompt has no variables yet. Add placeholders like
              {" {{project_name}}"} to make it reusable.
            </p>
          )}

          <div className="final-preview">
            <div className="preview-toolbar">
              <span>Final prompt</span>
              <button
                className="small-button"
                type="button"
                onClick={handleCopy}
                disabled={!finalPrompt.trim()}
              >
                <Clipboard size={15} />
                Copy
              </button>
            </div>
            <pre>{finalPrompt || "Select or write a prompt to preview."}</pre>
          </div>
        </>
      ) : (
        <p className="muted-copy">
          Select a prompt card or start editing to generate a live final prompt.
        </p>
      )}
    </section>
  );
}
