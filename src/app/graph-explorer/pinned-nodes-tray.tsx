import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { graphTypeColors, type GraphNode } from "./graph-explorer.model";

interface PinnedNodesTrayProps {
  nodes: GraphNode[];
  onSelectNode(nodeId: string): void;
  onTogglePin(nodeId: string): void;
}

export function PinnedNodesTray({
  nodes,
  onSelectNode,
  onTogglePin,
}: PinnedNodesTrayProps) {
  if (!nodes.length) {
    return null;
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between gap-3">
          <CardTitle className="text-base">Pinned entities</CardTitle>
          <Badge variant="outline" className="border-line-dim bg-raised">
            {nodes.length}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="flex flex-wrap gap-2">
          {nodes.map((node) => (
            <div
              key={node.id}
              className="flex items-center gap-2 rounded-full border border-line-dim bg-raised px-3 py-1.5"
            >
              <button
                type="button"
                className="text-sm text-ink-bright"
                onClick={() => onSelectNode(node.id)}
              >
                {node.label}
              </button>
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: graphTypeColors[node.type] }}
              />
              <Button
                variant="ghost"
                size="sm"
                className="h-auto px-1 py-0 text-xs text-ink-muted"
                onClick={() => onTogglePin(node.id)}
              >
                Remove
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
