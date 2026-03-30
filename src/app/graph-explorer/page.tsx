import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Maximize,
  Minimize,
  MousePointer2,
  Network,
  Search,
  Settings2,
  Share2,
  ZoomIn,
  ZoomOut,
  Target,
  Hash,
  Globe,
  Navigation,
} from "lucide-react";

interface Node {
  id: string;
  label: string;
  type: "ip" | "domain" | "hash" | "actor" | "campaign";
  x: number;
  y: number;
  score: number;
}

interface Edge {
  source: string;
  target: string;
  label: string;
}

const mockNodes: Node[] = [
  { id: "n1", label: "APT29", type: "actor", x: 400, y: 300, score: 100 },
  {
    id: "n2",
    label: "Operation Ghost",
    type: "campaign",
    x: 250,
    y: 250,
    score: 90,
  },
  {
    id: "n3",
    label: "SolarWinds",
    type: "campaign",
    x: 550,
    y: 200,
    score: 95,
  },
  { id: "n4", label: "192.168.1.100", type: "ip", x: 200, y: 400, score: 60 },
  {
    id: "n5",
    label: "evil-domain.com",
    type: "domain",
    x: 600,
    y: 450,
    score: 85,
  },
  { id: "n6", label: "a1b2c3d4...", type: "hash", x: 400, y: 500, score: 75 },
  { id: "n7", label: "malicious.js", type: "hash", x: 750, y: 350, score: 80 },
];

const mockEdges: Edge[] = [
  { source: "n1", target: "n2", label: "executes" },
  { source: "n1", target: "n3", label: "executes" },
  { source: "n2", target: "n4", label: "targets" },
  { source: "n3", target: "n5", label: "uses_infrastructure" },
  { source: "n5", target: "n6", label: "drops" },
  { source: "n1", target: "n6", label: "authors" },
  { source: "n5", target: "n7", label: "hosts" },
];

const typeColors: Record<string, string> = {
  ip: "var(--info)",
  domain: "var(--medium)",
  hash: "var(--low)",
  actor: "var(--critical)",
  campaign: "var(--token)",
};

const typeIcons: Record<string, React.ElementType> = {
  ip: Navigation,
  domain: Globe,
  hash: Hash,
  actor: Target,
  campaign: Network,
};

export default function GraphExplorerPage() {
  const [fullscreen, setFullscreen] = useState(false);
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);

  return (
    <div
      className={`space-y-6 ${fullscreen ? "fixed inset-0 z-50 bg-base p-6 overflow-hidden" : ""}`}
    >
      {/* Header */}
      {!fullscreen && (
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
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
                Visual relationship mapping for IoCs, actors, and campaigns to
                uncover hidden infrastructure links.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-muted" />
              <Input
                placeholder="Search nodes..."
                className="pl-9 bg-panel border-line-dim"
              />
            </div>
          </div>
        </div>
      )}

      {/* Main Canvas Area */}
      <div
        className={`relative flex gap-4 ${fullscreen ? "h-[calc(100vh-3rem)]" : "h-[700px]"}`}
      >
        {/* Graph Canvas Placeholder */}
        <div className="flex-1 rounded-xl border border-line-dim bg-panel overflow-hidden relative shadow-[var(--shadow-card)]">
          {/* Canvas Toolbar */}
          <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
            <div className="flex flex-col rounded-md border border-line-dim bg-raised shadow-sm">
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 rounded-none border-b border-line-dim text-ink-muted hover:text-ink-bright"
              >
                <ZoomIn className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 rounded-none border-b border-line-dim text-ink-muted hover:text-ink-bright"
              >
                <ZoomOut className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 rounded-none text-ink-muted hover:text-ink-bright"
              >
                <MousePointer2 className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="absolute top-4 right-4 z-10 flex gap-2">
            <Button
              variant="outline"
              size="sm"
              className="bg-raised border-line-dim gap-2"
            >
              <Settings2 className="h-4 w-4" /> Layout
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="bg-raised border-line-dim"
              onClick={() => setFullscreen(!fullscreen)}
            >
              {fullscreen ? (
                <Minimize className="h-4 w-4" />
              ) : (
                <Maximize className="h-4 w-4" />
              )}
            </Button>
          </div>

          {/* SVG Context (Mocking the Graph) */}
          <svg className="w-full h-full cursor-grab active:cursor-grabbing">
            <defs>
              <pattern
                id="grid"
                width="40"
                height="40"
                patternUnits="userSpaceOnUse"
              >
                <circle cx="2" cy="2" r="1" fill="var(--line-mid)" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />

            {/* Edges */}
            {mockEdges.map((edge, i) => {
              const source = mockNodes.find((n) => n.id === edge.source)!;
              const target = mockNodes.find((n) => n.id === edge.target)!;
              return (
                <g key={i}>
                  <line
                    x1={source.x}
                    y1={source.y}
                    x2={target.x}
                    y2={target.y}
                    stroke="var(--line-mid)"
                    strokeWidth="2"
                  />
                  <text
                    x={(source.x + target.x) / 2}
                    y={(source.y + target.y) / 2 - 5}
                    fill="var(--ink-muted)"
                    fontSize="10"
                    textAnchor="middle"
                    className="font-mono bg-panel"
                  >
                    {edge.label}
                  </text>
                </g>
              );
            })}

            {/* Nodes */}
            {mockNodes.map((node) => {
              const isSelected = selectedNode?.id === node.id;
              return (
                <g
                  key={node.id}
                  transform={`translate(${node.x}, ${node.y})`}
                  onClick={() => setSelectedNode(node)}
                  className="cursor-pointer"
                >
                  <circle
                    r={isSelected ? 24 : 20}
                    fill="var(--raised)"
                    stroke={typeColors[node.type]}
                    strokeWidth={isSelected ? 3 : 2}
                    className="transition-all duration-200"
                  />
                  <text
                    y="35"
                    fill={isSelected ? "var(--ink-bright)" : "var(--ink-dim)"}
                    fontSize="12"
                    textAnchor="middle"
                    className="font-medium drop-shadow-md"
                  >
                    {node.label}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Legend */}
          <div className="absolute bottom-4 left-4 flex gap-3 rounded-md border border-line-dim bg-panel/90 backdrop-blur-sm p-3 shadow-md">
            {Object.entries(typeColors).map(([type, color]) => (
              <div key={type} className="flex items-center gap-1.5">
                <div
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: color }}
                />
                <span className="text-xs text-ink-muted capitalize">
                  {type}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Sidebar (Node Details) */}
        {selectedNode && (
          <div className="w-80 shrink-0 flex flex-col gap-4">
            <Card className="flex-1 overflow-y-auto">
              <CardHeader className="pb-3 border-b border-line-dim">
                <div className="flex items-center justify-between">
                  <Badge
                    variant="outline"
                    className="capitalize font-mono"
                    style={{
                      borderColor: typeColors[selectedNode.type],
                      color: typeColors[selectedNode.type],
                    }}
                  >
                    {selectedNode.type}
                  </Badge>
                  <div className="flex gap-1 border border-line-dim rounded">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 text-ink-muted hover:text-ink-bright"
                    >
                      <Share2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
                <CardTitle className="mt-3 text-xl">
                  {selectedNode.label}
                </CardTitle>
                <CardDescription>
                  Risk Score:{" "}
                  <span className="text-token font-bold font-mono">
                    {selectedNode.score}
                  </span>
                  /100
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-4 space-y-4">
                <div>
                  <h4 className="text-xs font-semibold text-ink-muted uppercase tracking-wider mb-2">
                    Properties
                  </h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-ink-dim">First Seen</span>
                      <span className="text-ink-bright font-mono text-xs">
                        2026-01-15
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-ink-dim">Last Seen</span>
                      <span className="text-ink-bright font-mono text-xs">
                        Just now
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-ink-dim">Degree</span>
                      <span className="text-ink-bright font-mono text-xs">
                        {
                          mockEdges.filter(
                            (e) =>
                              e.source === selectedNode.id ||
                              e.target === selectedNode.id,
                          ).length
                        }
                      </span>
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-ink-muted uppercase tracking-wider mb-2">
                    Connected Entities
                  </h4>
                  <div className="space-y-2">
                    {mockEdges
                      .filter(
                        (e) =>
                          e.source === selectedNode.id ||
                          e.target === selectedNode.id,
                      )
                      .map((edge, i) => {
                        const otherId =
                          edge.source === selectedNode.id
                            ? edge.target
                            : edge.source;
                        const otherNode = mockNodes.find(
                          (n) => n.id === otherId,
                        )!;
                        return (
                          <div
                            key={i}
                            className="flex items-center justify-between text-xs p-2 rounded bg-raised border border-line-dim cursor-pointer hover:border-line-mid"
                            onClick={() => setSelectedNode(otherNode)}
                          >
                            <div className="flex items-center gap-2">
                              <div
                                className="h-2 w-2 rounded-full"
                                style={{
                                  backgroundColor: typeColors[otherNode.type],
                                }}
                              />
                              <span className="text-ink-bright truncate max-w-[120px]">
                                {otherNode.label}
                              </span>
                            </div>
                            <span className="text-ink-ghost italic text-[10px]">
                              {edge.label}
                            </span>
                          </div>
                        );
                      })}
                  </div>
                </div>
                <Button className="w-full mt-4" variant="secondary">
                  Pivot / Expand Node
                </Button>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
