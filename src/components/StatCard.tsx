import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string | number;
  accent?: "accent" | "critical" | "high" | "info" | "default";
  delta?: string;
  deltaDirection?: "up" | "down";
  className?: string;
}

const accentColors = {
  accent: "bg-token",
  critical: "bg-critical",
  high: "bg-high",
  info: "bg-info",
  default: "bg-ink-dim",
};

export function StatCard({
  label,
  value,
  accent = "default",
  delta,
  deltaDirection,
  className,
}: StatCardProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl border border-line-dim bg-base p-5 shadow-[var(--shadow-panel)]",
        className,
      )}
    >
      <div
        className={cn(
          "absolute top-0 left-0 right-0 h-0.5 rounded-t-xl",
          accentColors[accent],
        )}
      />
      <div className="mb-2 font-mono text-xs uppercase tracking-widest text-ink-muted">
        {label}
      </div>
      <div className="mb-2 font-mono text-3xl leading-none font-bold tracking-tight text-ink-bright">
        {value}
      </div>
      {delta && (
        <div
          className={cn(
            "font-mono text-sm",
            deltaDirection === "up" ? "text-critical" : "text-low",
          )}
        >
          {delta}
        </div>
      )}
    </div>
  );
}
