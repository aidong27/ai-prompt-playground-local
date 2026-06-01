import { Clipboard, Plus, Sparkles } from "lucide-react";
import { getPromptPreview } from "../lib/promptUtils";
import type { PromptTemplate } from "../types/prompt";

interface TemplateGalleryProps {
  templates: PromptTemplate[];
  onAddTemplate: (template: PromptTemplate) => void;
  onCopyTemplate: (template: PromptTemplate) => void;
}

export function TemplateGallery({
  templates,
  onAddTemplate,
  onCopyTemplate,
}: TemplateGalleryProps) {
  return (
    <section className="template-section" aria-labelledby="templates-title">
      <div className="content-section-heading">
        <div>
          <span className="eyebrow">Template library</span>
          <h2 id="templates-title">Reusable AI workflows</h2>
        </div>
        <Sparkles size={22} />
      </div>
      <div className="template-grid">
        {templates.map((template) => (
          <article className="template-tile" key={template.id}>
            <div className="template-topline">
              <span>{template.category}</span>
              <span>{template.useCase}</span>
            </div>
            <h3>{template.title}</h3>
            <p>{getPromptPreview(template.content, 130)}</p>
            <div className="tag-row compact-tags">
              {template.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <div className="template-actions">
              <button
                className="small-button"
                type="button"
                onClick={() => onAddTemplate(template)}
              >
                <Plus size={15} />
                Add
              </button>
              <button
                className="icon-button compact"
                type="button"
                onClick={() => onCopyTemplate(template)}
                aria-label={`Copy ${template.title}`}
                title="Copy template"
              >
                <Clipboard size={16} />
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

