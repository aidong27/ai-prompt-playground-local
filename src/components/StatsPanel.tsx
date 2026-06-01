import { Activity, Hash, Star, TimerReset } from "lucide-react";
import { calculateStats, formatDate } from "../lib/promptUtils";
import type { PromptItem } from "../types/prompt";

interface StatsPanelProps {
  prompts: PromptItem[];
}

export function StatsPanel({ prompts }: StatsPanelProps) {
  const stats = calculateStats(prompts);

  return (
    <section className="side-panel" aria-labelledby="stats-title">
      <div className="section-heading">
        <Activity size={18} />
        <h2 id="stats-title">Library Stats</h2>
      </div>
      <div className="stats-grid">
        <div className="stat-tile">
          <Hash size={16} />
          <span>Total prompts</span>
          <strong>{stats.totalPrompts}</strong>
        </div>
        <div className="stat-tile">
          <Hash size={16} />
          <span>Tags</span>
          <strong>{stats.tagCount}</strong>
        </div>
        <div className="stat-tile">
          <Star size={16} />
          <span>Average rating</span>
          <strong>{stats.averageRating.toFixed(1)}</strong>
        </div>
        <div className="stat-tile">
          <TimerReset size={16} />
          <span>Latest update</span>
          <strong>{formatDate(stats.latestUpdatedAt)}</strong>
        </div>
      </div>
    </section>
  );
}

