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
  graphTypeColors,
  type GraphNode,
} from "./graph-explorer.model";

interface GraphSidebarProps {
  selectedNode: GraphNode | null;
  connectedNodes: GraphNode[];
  isPinned: boolean;
  onSelectNode(nodeId: string): void;
  onTogglePin(): void;
  onExpand(): void;
}

export function GraphSidebar({
  selectedNode,
  connectedNodes,
  isPinned,
  onSelectNode,
  onTogglePin,
  onExpand,
}: GraphSidebarProps) {
  if (!selectedNode) {
    return (
      <Card className="w-full">
        <CardHeader>
          <CardTitle>Node details</CardTitle>
          <CardDescription>
            Click any entity in the graph to inspect relationships and pivot
            into related infrastructure.
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  return (
    <Card className="flex h-full flex-col overflow-hidden">
      <CardHeader className="border-b border-line-dim pb-4">
        <div className="flex items-center justify-between gap-3">
          <Badge
            variant="outline"
            className="capitalize font-mono"
            style={{
              borderColor: graphTypeColors[selectedNode.type],
              color: graphTypeColors[selectedNode.type],
            }}
          >
            {selectedNode.type}
          </Badge>
          <Badge variant="outline" className="border-line-dim bg-raised">
            Risk {selectedNode.score}
          </Badge>
        </div>
        <CardTitle className="mt-3 text-xl text-ink-bright">
          {selectedNode.label}
        </CardTitle>
        <CardDescription>
          Selected entity context, neighboring infrastructure, and immediate
          investigation actions.
        </CardDescription>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-5 overflow-y-auto pt-5">
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-lg border border-line-dim bg-raised p-3">
            <p className="text-xs uppercase tracking-[0.2em] text-ink-muted">
              First Seen
            </p>
            <p className="mt-2 font-mono text-sm text-ink-bright">
              {selectedNode.firstSeen ?? "Unknown"}
            </p>
          </div>
          <div className="rounded-lg border border-line-dim bg-raised p-3">
            <p className="text-xs uppercase tracking-[0.2em] text-ink-muted">
              Last Seen
            </p>
            <p className="mt-2 font-mono text-sm text-ink-bright">
              {selectedNode.lastSeen ?? "Unknown"}
            </p>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between gap-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.24em] text-ink-muted">
              Connected Entities
            </h4>
            <Badge variant="outline" className="border-line-dim bg-raised">
              {connectedNodes.length}
            </Badge>
          </div>
          <div className="space-y-2">
            {connectedNodes.map((node) => (
              <button
                key={node.id}
                type="button"
                className="flex w-full items-center justify-between rounded-lg border border-line-dim bg-raised px-3 py-2 text-left transition-colors hover:border-line-mid"
                onClick={() => onSelectNode(node.id)}
              >
                <div className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: graphTypeColors[node.type] }}
                  />
                  <span className="text-sm text-ink-bright">{node.label}</span>
                </div>
                <span className="text-xs text-ink-muted">{node.score}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-lg bg-raised p-3">
          <div className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-ink-muted">
            Analyst note
          </div>
          <p className="text-sm leading-6 text-ink-dim">
            This entity remains in active scope. Expand when you want more
            neighboring infrastructure, or pin it to keep it visible while
            navigating the rest of the graph.
          </p>
        </div>

        <div className="mt-auto flex flex-col gap-2">
          <Button onClick={onTogglePin}>{isPinned ? "Unpin Node" : "Pin Node"}</Button>
          <Button variant="secondary" onClick={onExpand}>
            Expand Node
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
