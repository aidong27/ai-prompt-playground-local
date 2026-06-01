import { RotateCcw, SlidersHorizontal } from "lucide-react";
import { USE_CASES, type PromptFilters, type SortMode } from "../types/prompt";

interface TagFilterProps {
  tags: string[];
  filters: PromptFilters;
  onChange: (filters: PromptFilters) => void;
  onReset: () => void;
}

const sortOptions: Array<{ value: SortMode; label: string }> = [
  { value: "updated-desc", label: "Newest updated" },
  { value: "updated-asc", label: "Oldest updated" },
  { value: "rating-desc", label: "Highest rating" },
  { value: "rating-asc", label: "Lowest rating" },
];

export function TagFilter({ tags, filters, onChange, onReset }: TagFilterProps) {
  return (
    <section className="control-block" aria-labelledby="filters-title">
      <div className="section-heading">
        <SlidersHorizontal size={18} />
        <h2 id="filters-title">Filters</h2>
      </div>

      <label className="field-label">
        <span>Use case</span>
        <select
          value={filters.useCase}
          onChange={(event) =>
            onChange({
              ...filters,
              useCase: event.target.value as PromptFilters["useCase"],
            })
          }
        >
          <option value="All">All use cases</option>
          {USE_CASES.map((useCase) => (
            <option key={useCase} value={useCase}>
              {useCase}
            </option>
          ))}
        </select>
      </label>

      <label className="field-label">
        <span>Minimum rating</span>
        <select
          value={filters.minRating}
          onChange={(event) =>
            onChange({ ...filters, minRating: Number(event.target.value) })
          }
        >
          {[1, 2, 3, 4, 5].map((rating) => (
            <option key={rating} value={rating}>
              {rating}+
            </option>
          ))}
        </select>
      </label>

      <label className="field-label">
        <span>Sort</span>
        <select
          value={filters.sortMode}
          onChange={(event) =>
            onChange({ ...filters, sortMode: event.target.value as SortMode })
          }
        >
          {sortOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>

      <div className="tag-filter-list" aria-label="Tag filters">
        <button
          className={!filters.selectedTag ? "tag-filter active" : "tag-filter"}
          type="button"
          onClick={() => onChange({ ...filters, selectedTag: "" })}
        >
          All tags
        </button>
        {tags.map((tag) => (
          <button
            key={tag}
            className={filters.selectedTag === tag ? "tag-filter active" : "tag-filter"}
            type="button"
            onClick={() => onChange({ ...filters, selectedTag: tag })}
          >
            {tag}
          </button>
        ))}
      </div>

      <button className="ghost-button full-width" type="button" onClick={onReset}>
        <RotateCcw size={16} />
        Reset filters
      </button>
    </section>
  );
}

