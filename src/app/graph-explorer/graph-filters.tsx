import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  graphEntityTypes,
  graphTypeColors,
  type GraphEntityType,
} from "./graph-explorer.model";

interface GraphFiltersProps {
  activeTypes: Set<GraphEntityType>;
  minimumScore: number;
  isolateMode: boolean;
  onToggleType(type: GraphEntityType): void;
  onScoreChange(value: number): void;
  onToggleIsolate(): void;
}

export function GraphFilters({
  activeTypes,
  minimumScore,
  isolateMode,
  onToggleType,
  onScoreChange,
  onToggleIsolate,
}: GraphFiltersProps) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <CardTitle>Graph filters</CardTitle>
            <CardDescription>
              Narrow the graph without losing the workspace context.
            </CardDescription>
          </div>
          <Button
            variant={isolateMode ? "default" : "outline"}
            size="sm"
            className={isolateMode ? "" : "border-line-dim bg-raised"}
            onClick={onToggleIsolate}
          >
            {isolateMode ? "Isolation On" : "Isolate Focus"}
          </Button>
        </div>
      </CardHeader>

      <CardContent className="space-y-4 pt-0">
        <div className="flex flex-wrap gap-2">
          {graphEntityTypes.map((type) => {
            const active = activeTypes.has(type);

            return (
              <button
                key={type}
                type="button"
                className="rounded-full border px-3 py-1.5 text-xs font-medium capitalize transition-colors"
                style={{
                  borderColor: active ? graphTypeColors[type] : "var(--line-dim)",
                  backgroundColor: active
                    ? "color-mix(in srgb, var(--raised) 72%, transparent)"
                    : "transparent",
                  color: active ? graphTypeColors[type] : "var(--ink-muted)",
                }}
                onClick={() => onToggleType(type)}
              >
                {type}
              </button>
            );
          })}
        </div>

        <div className="rounded-lg bg-raised p-3">
          <div className="mb-3 flex items-center justify-between gap-3">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-ink-muted">
              Risk threshold
            </p>
            <Badge variant="outline" className="border-line-dim bg-panel">
              {minimumScore}+
            </Badge>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            step={5}
            value={minimumScore}
            onChange={(event) => onScoreChange(Number(event.target.value))}
            className="w-full accent-[var(--token)]"
            aria-label="Risk threshold"
          />
          <div className="mt-2 flex items-center justify-between text-[11px] text-ink-muted">
            <span>show more context</span>
            <span>show only stronger links</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
