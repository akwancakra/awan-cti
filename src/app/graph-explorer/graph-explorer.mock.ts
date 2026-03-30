import { type GraphPayload } from "./graph-explorer.model";

export function createInitialGraphPayload(): GraphPayload {
  return {
    nodes: [
      {
        id: "n1",
        label: "APT29",
        type: "actor",
        score: 100,
        firstSeen: "2026-01-15",
        lastSeen: "2026-03-30",
      },
      {
        id: "n2",
        label: "Operation Ghost",
        type: "campaign",
        score: 90,
        firstSeen: "2026-02-03",
        lastSeen: "2026-03-29",
      },
      {
        id: "n3",
        label: "SolarWinds",
        type: "campaign",
        score: 95,
        firstSeen: "2026-01-21",
        lastSeen: "2026-03-28",
      },
      {
        id: "n4",
        label: "192.168.1.100",
        type: "ip",
        score: 60,
        firstSeen: "2026-03-12",
        lastSeen: "2026-03-30",
      },
      {
        id: "n5",
        label: "evil-domain.com",
        type: "domain",
        score: 85,
        firstSeen: "2026-02-16",
        lastSeen: "2026-03-30",
      },
      {
        id: "n6",
        label: "a1b2c3d4",
        type: "hash",
        score: 75,
        firstSeen: "2026-02-18",
        lastSeen: "2026-03-27",
      },
      {
        id: "n7",
        label: "malicious.js",
        type: "hash",
        score: 80,
        firstSeen: "2026-03-01",
        lastSeen: "2026-03-30",
      },
    ],
    edges: [
      { id: "e1", source: "n1", target: "n2", label: "executes" },
      { id: "e2", source: "n1", target: "n3", label: "executes" },
      { id: "e3", source: "n2", target: "n4", label: "targets" },
      { id: "e4", source: "n3", target: "n5", label: "uses_infrastructure" },
      { id: "e5", source: "n5", target: "n6", label: "drops" },
      { id: "e6", source: "n1", target: "n6", label: "authors" },
      { id: "e7", source: "n5", target: "n7", label: "hosts" },
    ],
  };
}
