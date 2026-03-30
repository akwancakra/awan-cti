import { useMemo, useRef, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { GraphCanvas, type GraphCanvasHandle } from "./graph-canvas";
import { createGraphSnapshot } from "./graph-explorer.model";
import { GraphFilters } from "./graph-filters";
import { GraphSidebar } from "./graph-sidebar";
import { GraphToolbar } from "./graph-toolbar";
import { PinnedNodesTray } from "./pinned-nodes-tray";
import { useGraphExplorerState } from "./use-graph-explorer-state";

export default function GraphExplorerPage() {
  const [fullscreen, setFullscreen] = useState(false);
  const canvasRef = useRef<GraphCanvasHandle | null>(null);
  const graph = useGraphExplorerState();
  const visibleGraph = useMemo(
    () => createGraphSnapshot(graph.filtered),
    [graph.filtered],
  );
  const statItems = [
    { label: "Visible nodes", value: visibleGraph.nodes.length, accent: "var(--token)" },
    { label: "Visible edges", value: visibleGraph.edges.length, accent: "var(--info)" },
    { label: "Pinned", value: graph.pinnedNodes.length, accent: "var(--medium)" },
    { label: "Focus depth", value: graph.connectedNodes.length, accent: "var(--low)" },
  ];

  return (
    <div
      className={`space-y-6 ${fullscreen ? "fixed inset-0 z-50 overflow-auto bg-base p-6" : ""}`}
    >
      <GraphToolbar
        query={graph.query}
        onQueryChange={graph.setQuery}
        onZoomIn={() => canvasRef.current?.zoomIn()}
        onZoomOut={() => canvasRef.current?.zoomOut()}
        onFitView={() => canvasRef.current?.fitView()}
        onReheat={() => canvasRef.current?.reheat()}
        fullscreen={fullscreen}
        onToggleFullscreen={() => setFullscreen((current) => !current)}
      />

      <div className="grid grid-cols-4 gap-3">
        {statItems.map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-line-dim bg-panel p-3 shadow-[var(--shadow-card)]"
          >
            <div
              className="font-mono text-2xl font-bold"
              style={{ color: item.accent }}
            >
              {item.value}
            </div>
            <div className="mt-0.5 text-xs text-ink-muted">{item.label}</div>
          </div>
        ))}
      </div>

      <GraphFilters
        activeTypes={graph.activeTypes}
        minimumScore={graph.minimumScore}
        isolateMode={graph.isolateMode}
        onToggleType={graph.toggleType}
        onScoreChange={graph.setMinimumScore}
        onToggleIsolate={() => graph.setIsolateMode(!graph.isolateMode)}
      />

      <PinnedNodesTray
        nodes={graph.pinnedNodes}
        onSelectNode={graph.setSelectedNodeId}
        onTogglePin={graph.togglePin}
      />

      <div
        className={`grid gap-4 ${fullscreen ? "min-h-[calc(100vh-16rem)] grid-cols-[minmax(0,1fr)_320px]" : "h-[720px] grid-cols-[minmax(0,1fr)_320px]"}`}
      >
        <Card className="min-h-0 overflow-hidden">
          <CardContent className="flex h-full flex-col p-0">
            <div className="flex items-center justify-between border-b border-line-dim px-4 py-3">
              <div>
                <div className="text-sm font-medium text-ink-bright">
                  Active graph canvas
                </div>
                <div className="text-xs text-ink-muted">
                  Pan, zoom, and select entities to inspect their direct neighborhood.
                </div>
              </div>
              <Badge variant="outline" className="border-line-dim bg-raised">
                {graph.query ? "Filtered" : "Full view"}
              </Badge>
            </div>

            <div className="relative min-h-0 flex-1 overflow-hidden">
              {graph.filtered.nodes.length ? (
                <GraphCanvas
                  key={`${visibleGraph.nodes.map((node) => node.id).join("|")}:${visibleGraph.edges.length}`}
                  ref={canvasRef}
                  graph={visibleGraph}
                  selectedNodeId={graph.selectedNodeId}
                  pinnedNodeIds={graph.pinnedNodeIds}
                  hoveredNodeId={graph.hoveredNodeId}
                  onHoverNode={graph.setHoveredNodeId}
                  onSelectNode={graph.setSelectedNodeId}
                />
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-3 px-6 text-center">
                  <Badge variant="outline" className="border-line-dim bg-raised">
                    Empty View
                  </Badge>
                  <div>
                    <h2 className="text-lg font-semibold text-ink-bright">
                      No entities match the current filters
                    </h2>
                    <p className="mt-1 text-sm text-ink-muted">
                      Relax the risk threshold or re-enable more entity types to bring the graph back.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <div className="min-h-0">
          <GraphSidebar
            selectedNode={graph.selectedNode}
            connectedNodes={graph.connectedNodes}
            isPinned={
              !!graph.selectedNodeId && graph.pinnedNodeIds.includes(graph.selectedNodeId)
            }
            onSelectNode={graph.setSelectedNodeId}
            onTogglePin={() => {
              if (graph.selectedNodeId) {
                graph.togglePin(graph.selectedNodeId);
              }
            }}
            onExpand={() => {
              graph.expandSelectedNode();
              canvasRef.current?.reheat();
            }}
          />
        </div>
      </div>
    </div>
  );
}
