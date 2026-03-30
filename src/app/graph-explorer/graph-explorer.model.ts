import {
  Globe,
  Hash,
  Navigation,
  Network,
  type LucideIcon,
  Target,
} from "lucide-react";

export type GraphEntityType = "ip" | "domain" | "hash" | "actor" | "campaign";

export interface GraphNode {
  id: string;
  label: string;
  type: GraphEntityType;
  score: number;
  firstSeen?: string;
  lastSeen?: string;
  metadata?: Record<string, string | number | boolean>;
}

export interface GraphEdge {
  id: string;
  source: string;
  target: string;
  label: string;
  weight?: number;
}

export interface GraphPayload {
  nodes: GraphNode[];
  edges: GraphEdge[];
}

export interface GraphSnapshot extends GraphPayload {
  nodeMap: Map<string, GraphNode>;
  edgeMap: Map<string, GraphEdge>;
  neighborMap: Map<string, Set<string>>;
}

export interface GraphFilterState {
  query: string;
  activeTypes: Set<GraphEntityType>;
  minimumScore: number;
  isolateNodeId: string | null;
}

export const graphEntityTypes: GraphEntityType[] = [
  "actor",
  "campaign",
  "domain",
  "hash",
  "ip",
];

export const graphTypeColors: Record<GraphEntityType, string> = {
  actor: "var(--critical)",
  campaign: "var(--token)",
  domain: "var(--medium)",
  hash: "var(--low)",
  ip: "var(--info)",
};

export const graphTypeIcons: Record<GraphEntityType, LucideIcon> = {
  actor: Target,
  campaign: Network,
  domain: Globe,
  hash: Hash,
  ip: Navigation,
};

export function buildNeighborMap(edges: GraphEdge[]) {
  const neighborMap = new Map<string, Set<string>>();

  for (const edge of edges) {
    const sourceNeighbors = neighborMap.get(edge.source) ?? new Set<string>();
    sourceNeighbors.add(edge.target);
    neighborMap.set(edge.source, sourceNeighbors);

    const targetNeighbors = neighborMap.get(edge.target) ?? new Set<string>();
    targetNeighbors.add(edge.source);
    neighborMap.set(edge.target, targetNeighbors);
  }

  return neighborMap;
}

export function createGraphSnapshot(payload: GraphPayload): GraphSnapshot {
  return {
    nodes: [...payload.nodes],
    edges: [...payload.edges],
    nodeMap: new Map(payload.nodes.map((node) => [node.id, node])),
    edgeMap: new Map(payload.edges.map((edge) => [edge.id, edge])),
    neighborMap: buildNeighborMap(payload.edges),
  };
}

export function applyGraphFilters(
  snapshot: GraphSnapshot,
  filters: GraphFilterState,
): GraphPayload {
  const query = filters.query.trim().toLowerCase();
  const isolateNeighborhood = filters.isolateNodeId
    ? new Set([
        filters.isolateNodeId,
        ...(snapshot.neighborMap.get(filters.isolateNodeId) ?? []),
      ])
    : null;

  const nodes = snapshot.nodes.filter((node) => {
    const matchesQuery =
      !query || node.label.toLowerCase().includes(query);
    const matchesType = filters.activeTypes.has(node.type);
    const matchesScore = node.score >= filters.minimumScore;
    const matchesIsolation = !isolateNeighborhood || isolateNeighborhood.has(node.id);

    return matchesQuery && matchesType && matchesScore && matchesIsolation;
  });

  const visibleIds = new Set(nodes.map((node) => node.id));
  const edges = snapshot.edges.filter(
    (edge) => visibleIds.has(edge.source) && visibleIds.has(edge.target),
  );

  return { nodes, edges };
}

export function getConnectedNodeIds(snapshot: GraphSnapshot, nodeId: string) {
  return [...(snapshot.neighborMap.get(nodeId) ?? new Set<string>())];
}

export function expandGraphPayload(
  payload: GraphPayload,
  nodeId: string,
): GraphPayload {
  if (payload.nodes.some((node) => node.id.startsWith(`${nodeId}:`))) {
    return payload;
  }

  const seedNode = payload.nodes.find((node) => node.id === nodeId);
  if (!seedNode) {
    return payload;
  }

  const additions: GraphNode[] =
    seedNode.type === "domain"
      ? [
          {
            id: `${nodeId}:ip`,
            label: "45.77.12.8",
            type: "ip",
            score: 74,
            firstSeen: "2026-03-23",
            lastSeen: "2026-03-30",
          },
          {
            id: `${nodeId}:hash`,
            label: "loader-9f31",
            type: "hash",
            score: 68,
            firstSeen: "2026-03-25",
            lastSeen: "2026-03-30",
          },
        ]
      : [
          {
            id: `${nodeId}:domain`,
            label: `${seedNode.label}.ops`,
            type: "domain",
            score: 72,
            firstSeen: "2026-03-18",
            lastSeen: "2026-03-30",
          },
          {
            id: `${nodeId}:campaign`,
            label: `${seedNode.label} Relay`,
            type: "campaign",
            score: 77,
            firstSeen: "2026-03-20",
            lastSeen: "2026-03-30",
          },
        ];

  const edges: GraphEdge[] = additions.map((node, index) => ({
    id: `${nodeId}:edge:${index}`,
    source: nodeId,
    target: node.id,
    label: index === 0 ? "expands_to" : "related_to",
  }));

  return {
    nodes: [...payload.nodes, ...additions],
    edges: [...payload.edges, ...edges],
  };
}
