import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi } from "vitest";
import {
  applyGraphFilters,
  buildNeighborMap,
  createGraphSnapshot,
  expandGraphPayload,
  type GraphPayload,
} from "./graph-explorer.model";
import { createInitialGraphPayload } from "./graph-explorer.mock";
import { GraphCanvas } from "./graph-canvas";
import GraphExplorerPage from "./page";

vi.mock("sigma", () => ({
  default: class SigmaMock {
    on() {
      return this;
    }
    refresh() {
      return this;
    }
    kill() {
      return this;
    }
    setGraph() {
      return this;
    }
    getCamera() {
      return {
        animatedZoom: () => Promise.resolve(),
        animatedUnzoom: () => Promise.resolve(),
        animatedReset: () => Promise.resolve(),
      };
    }
  },
}));

const payload: GraphPayload = {
  nodes: [
    { id: "n1", label: "APT29", type: "actor", score: 100 },
    { id: "n2", label: "Operation Ghost", type: "campaign", score: 90 },
    { id: "n3", label: "evil-domain.com", type: "domain", score: 85 },
    { id: "n4", label: "malicious.js", type: "hash", score: 45 },
  ],
  edges: [
    { id: "e1", source: "n1", target: "n2", label: "executes" },
    { id: "e2", source: "n2", target: "n3", label: "uses" },
    { id: "e3", source: "n3", target: "n4", label: "hosts" },
  ],
};

describe("graph explorer model", () => {
  it("builds a neighbor map for one-hop highlighting", () => {
    const neighbors = buildNeighborMap(payload.edges);

    expect(neighbors.get("n2")).toEqual(new Set(["n1", "n3"]));
    expect(neighbors.get("n4")).toEqual(new Set(["n3"]));
  });

  it("filters by query, type, and score without mutating the source payload", () => {
    const snapshot = createGraphSnapshot(payload);
    const filtered = applyGraphFilters(snapshot, {
      query: "evil",
      activeTypes: new Set(["domain", "hash"]),
      minimumScore: 60,
      isolateNodeId: null,
    });

    expect(filtered.nodes.map((node) => node.id)).toEqual(["n3"]);
    expect(filtered.edges).toEqual([]);
    expect(snapshot.nodes).toHaveLength(4);
  });

  it("isolates the selected node and its one-hop neighborhood", () => {
    const snapshot = createGraphSnapshot(payload);
    const filtered = applyGraphFilters(snapshot, {
      query: "",
      activeTypes: new Set(["actor", "campaign", "domain", "hash", "ip"]),
      minimumScore: 0,
      isolateNodeId: "n2",
    });

    expect(filtered.nodes.map((node) => node.id).sort()).toEqual([
      "n1",
      "n2",
      "n3",
    ]);
    expect(filtered.edges.map((edge) => edge.id).sort()).toEqual(["e1", "e2"]);
  });

  it("adds unique mock expansion nodes and edges for an expanded node", () => {
    const expanded = expandGraphPayload(payload, "n3");

    expect(expanded.nodes.length).toBeGreaterThan(payload.nodes.length);
    expect(expanded.edges.length).toBeGreaterThan(payload.edges.length);
    expect(expanded.nodes.some((node) => node.id.startsWith("n3:"))).toBe(true);
  });

  it("produces a rich initial graph payload with multiple entity types", () => {
    const initialPayload = createInitialGraphPayload();

    expect(initialPayload.nodes.length).toBeGreaterThanOrEqual(7);
    expect(new Set(initialPayload.nodes.map((node) => node.type))).toEqual(
      new Set(["actor", "campaign", "domain", "hash", "ip"]),
    );
  });

  it("renders node labels from the filtered graph payload", () => {
    const snapshot = createGraphSnapshot(createInitialGraphPayload());

    render(
      <GraphCanvas
        graph={snapshot}
        selectedNodeId="n1"
        pinnedNodeIds={["n3"]}
        hoveredNodeId={null}
        onHoverNode={() => {}}
        onSelectNode={() => {}}
      />,
    );

    expect(screen.getByText("APT29")).toBeInTheDocument();
  });

  it("allows searching and pinning through the page UI", async () => {
    const user = userEvent.setup();
    render(<GraphExplorerPage />);

    await user.type(screen.getByPlaceholderText("Search nodes..."), "evil");
    expect(screen.getByText("evil-domain.com")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /pin node/i }));
    expect(screen.getByText(/Pinned entities/i)).toBeInTheDocument();
  });

  it("expands the focused node and shows the new related entities", async () => {
    const user = userEvent.setup();
    render(<GraphExplorerPage />);

    await user.click(screen.getByText("evil-domain.com"));
    await user.click(screen.getByRole("button", { name: /expand node/i }));

    expect(screen.getAllByText("45.77.12.8").length).toBeGreaterThan(0);
  });
});
