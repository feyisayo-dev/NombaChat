import { TrendingDown, TrendingUp } from "lucide-react";

export function StatCard({
  label,
  value,
  delta,
  up,
  icon: Icon,
  deltaNote,
}: {
  label: string;
  value: string;
  delta: string;
  up: boolean;
  icon: React.ElementType;
  deltaNote: string;
}) {
  return (
    <div className="card stat">
      <div className="stat-top">
        <span className="stat-label">{label}</span>
        <span className="stat-icon">
          <Icon size={18} />
        </span>
      </div>
      <div className="stat-value">{value}</div>
      <div className="stat-foot">
        <span className={`delta ${up ? "up" : "down"}`}>
          {up ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
          {delta}
        </span>
        <span className="stat-note">{deltaNote}</span>
      </div>
    </div>
  );
}