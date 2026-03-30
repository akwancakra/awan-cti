import Graph from "graphology";
import forceAtlas2 from "graphology-layout-forceatlas2";
import Sigma from "sigma";
import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
} from "react";
import { cn } from "@/lib/utils";
import {
  buildNeighborMap,
  type GraphPayload,
  type GraphSnapshot,
} from "./graph-explorer.model";

export interface GraphCanvasHandle {
  zoomIn(): void;
  zoomOut(): void;
  fitView(): void;
  resetView(): void;
  reheat(): void;
}

interface GraphCanvasProps {
  graph: GraphPayload | GraphSnapshot;
  selectedNodeId: string | null;
  pinnedNodeIds: string[];
  hoveredNodeId: string | null;
  onHoverNode(nodeId: string | null): void;
  onSelectNode(nodeId: string): void;
}

type SigmaNodeAttributes = {
  label: string;
  x: number;
  y: number;
  size: number;
  color: string;
  score: number;
  entityType: string;
};

type SigmaEdgeAttributes = {
  label: string;
  size: number;
  color: string;
};

const sigmaNodeColors = {
  actor: "#f43f5e",
  campaign: "#2dd4bf",
  domain: "#d97706",
  hash: "#34d399",
  ip: "#2563eb",
} as const;

const sigmaActiveNodeColors = {
  actor: "#be123c",
  campaign: "#0f766e",
  domain: "#b45309",
  hash: "#15803d",
  ip: "#1d4ed8",
} as const;

function hasNodeMap(graph: GraphPayload | GraphSnapshot): graph is GraphSnapshot {
  return "nodeMap" in graph;
}

function createSigmaGraph(payload: GraphPayload) {
  const sigmaGraph = new Graph<SigmaNodeAttributes, SigmaEdgeAttributes>();
  const totalNodes = Math.max(payload.nodes.length, 1);

  payload.nodes.forEach((node, index) => {
    const angle = (Math.PI * 2 * index) / totalNodes;
    const radius = 1 + (index % 4) * 0.25;

    sigmaGraph.addNode(node.id, {
      label: node.label,
      x: Math.cos(angle) * radius,
      y: Math.sin(angle) * radius,
      size: 8 + node.score / 16,
      color: sigmaNodeColors[node.type],
      score: node.score,
      entityType: node.type,
    });
  });

  payload.edges.forEach((edge) => {
    if (!sigmaGraph.hasNode(edge.source) || !sigmaGraph.hasNode(edge.target)) {
      return;
    }

    sigmaGraph.addEdgeWithKey(edge.id, edge.source, edge.target, {
      label: edge.label,
      size: 1.4,
      color: "rgba(131, 148, 181, 0.35)",
    });
  });

  if (sigmaGraph.order > 1) {
    forceAtlas2.assign(sigmaGraph, {
      iterations: 80,
      settings: {
        gravity: 0.05,
        scalingRatio: 7,
        slowDown: 12,
        barnesHutOptimize: true,
      },
    });
  }

  return sigmaGraph;
}

export const GraphCanvas = forwardRef<GraphCanvasHandle, GraphCanvasProps>(
  function GraphCanvas(
    {
      graph,
      selectedNodeId,
      pinnedNodeIds,
      hoveredNodeId,
      onHoverNode,
      onSelectNode,
    },
    ref,
  ) {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const outlineCanvasRef = useRef<HTMLCanvasElement | null>(null);
    const sigmaRef = useRef<Sigma<SigmaNodeAttributes, SigmaEdgeAttributes> | null>(null);
    const interactionRef = useRef({
      selectedNodeId,
      hoveredNodeId,
      pinnedNodeIds,
    });

    const payload = useMemo(
      () => (hasNodeMap(graph) ? { nodes: graph.nodes, edges: graph.edges } : graph),
      [graph],
    );
    const sigmaGraph = useMemo(() => createSigmaGraph(payload), [payload]);
    const neighborMap = useMemo(() => buildNeighborMap(payload.edges), [payload.edges]);

    useEffect(() => {
      interactionRef.current = {
        selectedNodeId,
        hoveredNodeId,
        pinnedNodeIds,
      };

      sigmaRef.current?.refresh();
    }, [hoveredNodeId, pinnedNodeIds, selectedNodeId]);

    useEffect(() => {
      if (!containerRef.current || import.meta.env.MODE === "test") {
        return;
      }

      const sigma = new Sigma(sigmaGraph, containerRef.current, {
        allowInvalidContainer: true,
        renderLabels: true,
        renderEdgeLabels: false,
        labelDensity: 1,
        labelGridCellSize: 120,
        labelRenderedSizeThreshold: 0,
        hideEdgesOnMove: false,
        hideLabelsOnMove: false,
        zIndex: true,
        defaultEdgeColor: "rgba(131, 148, 181, 0.35)",
        defaultNodeColor: "#7dd3fc",
        labelFont: "Geist Variable, sans-serif",
        labelWeight: "500",
        labelSize: 13,
        labelColor: {
          attribute: "default",
          color: "#dbe7f5",
        },
        defaultDrawNodeLabel: (context, data, settings) => {
          if (!data.label) {
            return;
          }

          const fontSize = settings.labelSize;
          const offsetX = data.size + 10;

          context.save();
          context.font = `${settings.labelWeight} ${fontSize}px ${settings.labelFont}`;
          context.fillStyle = "#dbe7f5";
          context.textBaseline = "middle";
          context.shadowColor = "rgba(15, 23, 42, 0.9)";
          context.shadowBlur = 8;
          context.fillText(data.label, data.x + offsetX, data.y);
          context.restore();
        },
        defaultDrawNodeHover: (context, data) => {
          context.save();
          context.beginPath();
          context.arc(data.x, data.y, data.size + 7, 0, Math.PI * 2);
          context.strokeStyle = "rgba(255, 255, 255, 0.28)";
          context.lineWidth = 7;
          context.stroke();

          context.beginPath();
          context.arc(data.x, data.y, data.size + 2.5, 0, Math.PI * 2);
          context.strokeStyle = "#ffffff";
          context.lineWidth = 4;
          context.stroke();
          context.restore();
        },
        edgeReducer: (edge) => {
          const source = sigmaGraph.source(edge);
          const target = sigmaGraph.target(edge);
          const { selectedNodeId: currentSelected, hoveredNodeId: currentHovered } =
            interactionRef.current;

          const touchesSelected =
            !!currentSelected &&
            (source === currentSelected || target === currentSelected);
          const touchesHovered =
            !!currentHovered &&
            (source === currentHovered || target === currentHovered);

          return {
            ...sigmaGraph.getEdgeAttributes(edge),
            color: touchesSelected
              ? "rgba(97, 235, 226, 0.85)"
              : touchesHovered
                ? "rgba(148, 163, 184, 0.72)"
                : "rgba(131, 148, 181, 0.24)",
            size: touchesSelected ? 2.6 : touchesHovered ? 1.8 : 1.1,
            zIndex: touchesSelected ? 2 : 0,
          };
        },
        nodeReducer: (node, data) => {
          const {
            selectedNodeId: currentSelected,
            hoveredNodeId: currentHovered,
            pinnedNodeIds: currentPinned,
          } = interactionRef.current;

          const selectedNeighborhood = currentSelected
            ? neighborMap.get(currentSelected) ?? new Set<string>()
            : new Set<string>();
          const hoveredNeighborhood = currentHovered
            ? neighborMap.get(currentHovered) ?? new Set<string>()
            : new Set<string>();
          const isSelected = currentSelected === node;
          const isPinned = currentPinned.includes(node);
          const isHovered = currentHovered === node;
          const isSelectedNeighbor = selectedNeighborhood.has(node);
          const isHoveredNeighbor = hoveredNeighborhood.has(node);

          return {
            ...data,
            color: isSelected
              ? sigmaActiveNodeColors[data.entityType as keyof typeof sigmaActiveNodeColors]
              : isPinned
                ? "#22d3ee"
                : (data.color as string),
            size: isSelected
              ? (data.size as number) * 1.45
              : isPinned
                ? (data.size as number) * 1.2
                : isHovered || isSelectedNeighbor || isHoveredNeighbor
                  ? (data.size as number) * 1.08
                  : (data.size as number),
            label: data.label as string,
            highlighted: isSelected,
            forceLabel: true,
            zIndex: isSelected ? 3 : isPinned ? 2 : 1,
          };
        },
      });

      sigma.on("clickNode", ({ node }) => {
        onSelectNode(node);
      });
      sigma.on("enterNode", ({ node }) => {
        onHoverNode(node);
      });
      sigma.on("leaveNode", () => {
        onHoverNode(null);
      });
      sigma.on("clickStage", () => {
        onHoverNode(null);
      });

      const drawNodeOutlines = () => {
        const canvas = outlineCanvasRef.current;
        if (!canvas) {
          return;
        }

        const context = canvas.getContext("2d");
        if (!context) {
          return;
        }

        const { width, height } = sigma.getDimensions();
        const pixelRatio = window.devicePixelRatio || 1;

        canvas.width = width * pixelRatio;
        canvas.height = height * pixelRatio;
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;

        context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
        context.clearRect(0, 0, width, height);

        payload.nodes.forEach((node) => {
          const displayData = sigma.getNodeDisplayData(node.id);
          if (!displayData || displayData.hidden) {
            return;
          }

          const isSelected = interactionRef.current.selectedNodeId === node.id;
          const isPinned = interactionRef.current.pinnedNodeIds.includes(node.id);
          const isHovered = interactionRef.current.hoveredNodeId === node.id;
          const outlineRadius = Math.max(displayData.size + 2.5, 6);

          if (
            displayData.x - outlineRadius < 6 ||
            displayData.y - outlineRadius < 6 ||
            displayData.x + outlineRadius > width - 6 ||
            displayData.y + outlineRadius > height - 6
          ) {
            return;
          }

          if (isSelected) {
            context.beginPath();
            context.arc(
              displayData.x,
              displayData.y,
              outlineRadius + 5.5,
              0,
              Math.PI * 2,
            );
            context.strokeStyle = "rgba(255, 255, 255, 0.28)";
            context.lineWidth = 7;
            context.stroke();
          }

          context.beginPath();
          context.arc(
            displayData.x,
            displayData.y,
            outlineRadius,
            0,
            Math.PI * 2,
          );
          context.strokeStyle = isSelected
            ? "rgba(255, 255, 255, 1)"
            : isPinned
              ? "rgba(125, 211, 252, 0.92)"
              : isHovered
                ? "rgba(226, 232, 240, 0.86)"
                : "rgba(148, 163, 184, 0.68)";
          context.lineWidth = isSelected ? 4.5 : isPinned || isHovered ? 2.2 : 1.5;
          context.stroke();
        });

      };

      sigma.on("afterRender", drawNodeOutlines);

      sigma.getCamera().animatedReset({ duration: 250 });
      sigmaRef.current = sigma;
      window.requestAnimationFrame(drawNodeOutlines);

      return () => {
        sigma.off("afterRender", drawNodeOutlines);
        sigma.kill();
        sigmaRef.current = null;
      };
    }, [neighborMap, onHoverNode, onSelectNode, payload.nodes, sigmaGraph]);

    useImperativeHandle(
      ref,
      () => ({
        zoomIn() {
          void sigmaRef.current?.getCamera().animatedZoom({ duration: 180, factor: 1.35 });
        },
        zoomOut() {
          void sigmaRef.current?.getCamera().animatedUnzoom({ duration: 180, factor: 1.35 });
        },
        fitView() {
          void sigmaRef.current?.getCamera().animatedReset({ duration: 220 });
        },
        resetView() {
          void sigmaRef.current?.getCamera().animatedReset({ duration: 220 });
        },
        reheat() {
          const nextGraph = createSigmaGraph(payload);
          sigmaRef.current?.setGraph(nextGraph);
          void sigmaRef.current?.getCamera().animatedReset({ duration: 240 });
          sigmaRef.current?.refresh();
        },
      }),
      [payload],
    );

    return (
      <div className="relative h-full w-full overflow-hidden">
        <div
          ref={containerRef}
          className={cn(
            "absolute inset-0 h-full w-full bg-[#101827]",
            import.meta.env.MODE === "test" && "pointer-events-none opacity-0",
          )}
        />

        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.09),_transparent_36%),radial-gradient(circle_at_bottom,_rgba(244,63,94,0.08),_transparent_32%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:36px_36px]" />
        <canvas
          ref={outlineCanvasRef}
          className="pointer-events-none absolute inset-0 z-[2] h-full w-full"
        />

        <div className="sr-only" aria-label="Graph nodes">
          {payload.nodes.map((node) => (
            <button key={node.id} type="button" onClick={() => onSelectNode(node.id)}>
              {node.label}
            </button>
          ))}
        </div>

        <div className="pointer-events-none absolute bottom-4 left-4 rounded-full border border-white/8 bg-slate-950/70 px-3 py-1.5 text-[11px] uppercase tracking-[0.24em] text-slate-400 backdrop-blur">
          {payload.nodes.length} nodes / {payload.edges.length} edges
        </div>
      </div>
    );
  },
);
