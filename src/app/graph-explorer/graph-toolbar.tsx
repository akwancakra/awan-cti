import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Activity,
  Crosshair,
  Maximize,
  Minimize,
  Search,
  Sparkles,
  ZoomIn,
  ZoomOut,
} from "lucide-react";

interface GraphToolbarProps {
  query: string;
  onQueryChange(value: string): void;
  onZoomIn(): void;
  onZoomOut(): void;
  onFitView(): void;
  onReheat(): void;
  fullscreen: boolean;
  onToggleFullscreen(): void;
}

export function GraphToolbar({
  query,
  onQueryChange,
  onZoomIn,
  onZoomOut,
  onFitView,
  onReheat,
  fullscreen,
  onToggleFullscreen,
}: GraphToolbarProps) {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-2">
          <Badge
            variant="outline"
            className="border-line-dim bg-panel text-ink-muted"
          >
            Intelligence
          </Badge>
          <div>
            <h1 className="font-display text-2xl font-bold tracking-tight text-ink-bright">
              Graph Explorer
            </h1>
            <p className="mt-1 max-w-3xl text-base text-ink-muted">
              Visual workspace for tracing actors, campaigns, and infrastructure
              links across the current mock intelligence graph.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-line-dim bg-panel px-3 py-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-token opacity-70" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-token" />
          </span>
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted">
            live workspace
          </span>
        </div>
      </div>

      <Card>
        <CardContent className="flex flex-wrap items-center gap-3 p-4">
          <div className="relative min-w-[240px] flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
            <Input
              placeholder="Search nodes..."
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              className="border-line-dim bg-raised pl-9"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              className="border-line-dim bg-raised"
              aria-label="Zoom in"
              onClick={onZoomIn}
            >
              <ZoomIn className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="border-line-dim bg-raised"
              aria-label="Zoom out"
              onClick={onZoomOut}
            >
              <ZoomOut className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="gap-2 border-line-dim bg-raised"
              onClick={onFitView}
            >
              <Crosshair className="h-4 w-4" />
              Fit View
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="gap-2 border-line-dim bg-raised"
              onClick={onReheat}
            >
              <Sparkles className="h-4 w-4" />
              Reheat
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="border-line-dim bg-raised"
              aria-label={fullscreen ? "Exit fullscreen" : "Enter fullscreen"}
              onClick={onToggleFullscreen}
            >
              {fullscreen ? (
                <Minimize className="h-4 w-4" />
              ) : (
                <Maximize className="h-4 w-4" />
              )}
            </Button>
          </div>

          <div className="ml-auto flex items-center gap-2 text-xs text-ink-muted">
            <Activity className="h-3.5 w-3.5 text-token" />
            <span className="font-mono uppercase tracking-[0.18em]">
              interactive graph
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
