import { Search } from "lucide-react";
import type { PromptFilters } from "../types/prompt";

interface SearchBarProps {
  filters: PromptFilters;
  onChange: (filters: PromptFilters) => void;
}

export function SearchBar({ filters, onChange }: SearchBarProps) {
  return (
    <section className="control-block" aria-labelledby="search-title">
      <div className="section-heading">
        <Search size={18} />
        <h2 id="search-title">Search</h2>
      </div>
      <label className="field-label">
        <span>Title</span>
        <input
          value={filters.titleQuery}
          onChange={(event) =>
            onChange({ ...filters, titleQuery: event.target.value })
          }
          placeholder="Search prompt titles"
        />
      </label>
      <label className="field-label">
        <span>Body</span>
        <input
          value={filters.bodyQuery}
          onChange={(event) =>
            onChange({ ...filters, bodyQuery: event.target.value })
          }
          placeholder="Search prompt content"
        />
      </label>
    </section>
  );
}

