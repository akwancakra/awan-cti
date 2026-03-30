import { useDeferredValue, useMemo, useState } from "react";
import { createInitialGraphPayload } from "./graph-explorer.mock";
import {
  applyGraphFilters,
  createGraphSnapshot,
  expandGraphPayload,
  getConnectedNodeIds,
  graphEntityTypes,
  type GraphEntityType,
} from "./graph-explorer.model";

export function useGraphExplorerState() {
  const [payload, setPayload] = useState(() => createInitialGraphPayload());
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>("n1");
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
  const [pinnedNodeIds, setPinnedNodeIds] = useState<string[]>([]);
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const [activeTypes, setActiveTypes] = useState<Set<GraphEntityType>>(
    () => new Set(graphEntityTypes),
  );
  const [minimumScore, setMinimumScore] = useState(55);
  const [isolateMode, setIsolateMode] = useState(false);

  const snapshot = useMemo(() => createGraphSnapshot(payload), [payload]);
  const filtered = useMemo(
    () =>
      applyGraphFilters(snapshot, {
        query: deferredQuery,
        activeTypes,
        minimumScore,
        isolateNodeId: isolateMode ? selectedNodeId : null,
      }),
    [activeTypes, deferredQuery, isolateMode, minimumScore, selectedNodeId, snapshot],
  );

  const selectedNode = selectedNodeId
    ? snapshot.nodeMap.get(selectedNodeId) ?? null
    : null;

  const connectedNodes = selectedNodeId
    ? getConnectedNodeIds(snapshot, selectedNodeId)
        .map((id) => snapshot.nodeMap.get(id))
        .filter((node): node is NonNullable<typeof node> => Boolean(node))
    : [];

  const pinnedNodes = pinnedNodeIds
    .map((id) => snapshot.nodeMap.get(id))
    .filter((node): node is NonNullable<typeof node> => Boolean(node));

  return {
    payload,
    snapshot,
    filtered,
    query,
    activeTypes,
    minimumScore,
    isolateMode,
    selectedNodeId,
    selectedNode,
    hoveredNodeId,
    connectedNodes,
    pinnedNodes,
    pinnedNodeIds,
    setQuery,
    setMinimumScore,
    setHoveredNodeId,
    setSelectedNodeId,
    setIsolateMode,
    toggleType(type: GraphEntityType) {
      setActiveTypes((current) => {
        const next = new Set(current);

        if (next.has(type) && next.size > 1) {
          next.delete(type);
        } else {
          next.add(type);
        }

        return next;
      });
    },
    togglePin(nodeId: string) {
      setPinnedNodeIds((current) =>
        current.includes(nodeId)
          ? current.filter((id) => id !== nodeId)
          : [...current, nodeId],
      );
    },
    expandSelectedNode() {
      if (!selectedNodeId) {
        return;
      }

      setPayload((current) => expandGraphPayload(current, selectedNodeId));
    },
  };
}
