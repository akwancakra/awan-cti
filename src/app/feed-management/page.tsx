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
import {
  AlertTriangle,
  CheckCircle,
  Clock,
  Globe,
  Hash,
  Link,
  Network,
  Plus,
  RefreshCw,
  Settings,
  ToggleLeft,
  ToggleRight,
  Zap,
} from "lucide-react";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts";

interface Feed {
  id: string;
  name: string;
  type: "automatic" | "manual";
  provider: string;
  protocol: string;
  enabled: boolean;
  status: "ok" | "error" | "degraded" | "stale";
  lastPull: string;
  nextPull: string;
  iocCount: number;
  weeklyVolume: number[];
  errorMessage?: string;
  tlp: "WHITE" | "GREEN" | "AMBER" | "RED";
}

const mockFeeds: Feed[] = [
  {
    id: "f1",
    name: "Abuse.ch Feodo Tracker",
    type: "automatic",
    provider: "Abuse.ch",
    protocol: "HTTP/JSON",
    enabled: true,
    status: "ok",
    lastPull: "5 min ago",
    nextPull: "in 25 min",
    iocCount: 1247,
    weeklyVolume: [120, 145, 132, 158, 142, 139, 147],
    tlp: "WHITE",
  },
  {
    id: "f2",
    name: "Abuse.ch URLhaus",
    type: "automatic",
    provider: "Abuse.ch",
    protocol: "HTTP/CSV",
    enabled: true,
    status: "ok",
    lastPull: "12 min ago",
    nextPull: "in 18 min",
    iocCount: 3891,
    weeklyVolume: [380, 412, 395, 420, 401, 388, 419],
    tlp: "WHITE",
  },
  {
    id: "f3",
    name: "AlienVault OTX",
    type: "automatic",
    provider: "AlienVault",
    protocol: "API/JSON",
    enabled: true,
    status: "ok",
    lastPull: "1h ago",
    nextPull: "in 3h",
    iocCount: 562,
    weeklyVolume: [55, 62, 58, 71, 64, 60, 68],
    tlp: "GREEN",
  },
  {
    id: "f4",
    name: "MISP Shared Feed",
    type: "automatic",
    provider: "Local MISP",
    protocol: "MISP/API",
    enabled: true,
    status: "error",
    lastPull: "3h ago",
    nextPull: "—",
    iocCount: 0,
    weeklyVolume: [22, 18, 25, 0, 0, 0, 0],
    errorMessage: "Authentication failed — API key may have expired",
    tlp: "AMBER",
  },
  {
    id: "f5",
    name: "Shodan Streaming API",
    type: "automatic",
    provider: "Shodan",
    protocol: "WebSocket",
    enabled: true,
    status: "degraded",
    lastPull: "20 min ago",
    nextPull: "continuous",
    iocCount: 287,
    weeklyVolume: [30, 28, 32, 15, 12, 18, 24],
    errorMessage: "High latency — 3.4s average (threshold: 2s)",
    tlp: "WHITE",
  },
  {
    id: "f6",
    name: "Custom TAXII Feed",
    type: "manual",
    provider: "Internal",
    protocol: "TAXII 2.1",
    enabled: false,
    status: "stale",
    lastPull: "7d ago",
    nextPull: "Disabled",
    iocCount: 89,
    weeklyVolume: [12, 0, 0, 0, 0, 0, 0],
    tlp: "RED",
  },
];

const statusConfig = {
  ok: { label: "Healthy", color: "var(--low)", icon: CheckCircle },
  error: { label: "Error", color: "var(--critical)", icon: AlertTriangle },
  degraded: { label: "Degraded", color: "var(--medium)", icon: Clock },
  stale: { label: "Stale", color: "var(--ink-muted)", icon: Clock },
};

const tlpColors: Record<string, string> = {
  WHITE: "bg-[var(--raised)] text-[var(--ink-dim)] border border-[var(--line-dim)]",
  GREEN: "bg-[var(--low-dim)] text-[var(--low)]",
  AMBER: "bg-[var(--medium-dim)] text-[var(--medium)]",
  RED: "bg-[var(--critical-dim)] text-[var(--critical)]",
};

const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const chartConfig = {
  count: { label: "IoCs", color: "var(--token)" },
};

export default function FeedManagementPage() {
  const [feeds, setFeeds] = useState(mockFeeds);
  const [pulling, setPulling] = useState<string | null>(null);

  const toggleFeed = (id: string) => {
    setFeeds((prev) =>
      prev.map((f) => (f.id === id ? { ...f, enabled: !f.enabled, status: f.enabled ? "stale" : "ok" } : f))
    );
  };

  const triggerPull = (id: string) => {
    setPulling(id);
    setTimeout(() => setPulling(null), 2000);
  };

  const totalIocs = feeds.filter((f) => f.enabled).reduce((acc, f) => acc + f.iocCount, 0);
  const healthyCount = feeds.filter((f) => f.status === "ok").length;
  const errorCount = feeds.filter((f) => f.status === "error").length;
  const degradedCount = feeds.filter((f) => f.status === "degraded").length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <Badge variant="outline" className="border-line-dim bg-panel text-ink-muted">Ingestion</Badge>
          <div>
            <h1 className="font-display text-2xl font-bold tracking-tight text-ink-bright">Feed Management</h1>
            <p className="mt-1 max-w-3xl text-base text-ink-muted">
              Configure source feeds, monitor parser health, and manually trigger pulls when required.
            </p>
          </div>
        </div>
        <Button className="gap-1.5 shrink-0">
          <Plus className="h-4 w-4" /> Add Feed
        </Button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: "Active IoCs", value: totalIocs.toLocaleString(), color: "var(--token)" },
          { label: "Healthy Feeds", value: healthyCount, color: "var(--low)" },
          { label: "Errored", value: errorCount, color: "var(--critical)" },
          { label: "Degraded", value: degradedCount, color: "var(--medium)" },
        ].map(({ label, value, color }) => (
          <div key={label} className="rounded-xl border border-line-dim bg-panel p-4 shadow-[var(--shadow-card)]">
            <div className="text-xs text-ink-muted">{label}</div>
            <div className="mt-1 font-mono text-2xl font-bold" style={{ color }}>{value}</div>
          </div>
        ))}
      </div>

      {/* Feed cards */}
      <div className="space-y-3">
        {feeds.map((feed) => {
          const cfg = statusConfig[feed.status];
          const StatusIcon = cfg.icon;
          const volData = feed.weeklyVolume.map((count, i) => ({ day: weekDays[i], count }));
          const isPulling = pulling === feed.id;

          return (
            <div
              key={feed.id}
              className="rounded-xl border border-line-dim bg-panel p-5 shadow-[var(--shadow-card)] transition-colors hover:border-line-mid"
            >
              <div className="flex items-start gap-4">
                {/* Feed icon */}
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-raised">
                  <Network className="h-5 w-5 text-token" />
                </div>

                {/* Main info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-semibold text-ink-bright">{feed.name}</span>
                    <span className={`inline-flex items-center rounded px-2 py-0.5 text-xs font-mono font-semibold ${tlpColors[feed.tlp]}`}>
                      TLP:{feed.tlp}
                    </span>
                    <span className="rounded border border-line-dim bg-raised px-2 py-0.5 text-xs text-ink-muted">
                      {feed.protocol}
                    </span>
                    {feed.type === "manual" && (
                      <span className="rounded bg-[var(--info-dim)] px-2 py-0.5 text-xs text-[var(--info)]">Manual</span>
                    )}
                  </div>

                  <div className="mt-1.5 flex items-center gap-4 text-xs text-ink-muted flex-wrap">
                    <span className="flex items-center gap-1">
                      <StatusIcon className="h-3 w-3" style={{ color: cfg.color }} />
                      <span style={{ color: cfg.color }}>{cfg.label}</span>
                    </span>
                    <span>Provider: {feed.provider}</span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" /> Last pull: {feed.lastPull}
                    </span>
                    <span>Next: {feed.nextPull}</span>
                    <span className="font-mono text-token">{feed.iocCount.toLocaleString()} IoCs</span>
                  </div>

                  {feed.errorMessage && (
                    <div className="mt-2 flex items-start gap-1.5 rounded bg-[var(--critical-dim)] px-3 py-2 text-xs text-critical">
                      <AlertTriangle className="h-3.5 w-3.5 mt-0.5 shrink-0 text-critical" />
                      {feed.errorMessage}
                    </div>
                  )}
                </div>

                {/* Weekly volume sparkbar */}
                <div className="shrink-0 w-32">
                  <ChartContainer config={chartConfig} className="h-16 w-full">
                    <BarChart data={volData} barSize={8}>
                      <Bar dataKey="count" fill="var(--token)" opacity={feed.enabled ? 1 : 0.3} radius={[2, 2, 0, 0]} />
                    </BarChart>
                  </ChartContainer>
                  <div className="text-center text-xs text-ink-ghost">7-day volume</div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 shrink-0">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => triggerPull(feed.id)}
                    disabled={!feed.enabled || isPulling}
                    className="gap-1.5"
                  >
                    <RefreshCw className={`h-3.5 w-3.5 ${isPulling ? "animate-spin" : ""}`} />
                    {isPulling ? "Pulling…" : "Pull Now"}
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Settings className="h-4 w-4" />
                  </Button>
                  <button
                    onClick={() => toggleFeed(feed.id)}
                    className="flex items-center gap-1 rounded px-2 py-1 transition-colors hover:bg-raised"
                  >
                    {feed.enabled ? (
                      <ToggleRight className="h-5 w-5 text-low" />
                    ) : (
                      <ToggleLeft className="h-5 w-5 text-ink-muted" />
                    )}
                    <span className="text-xs text-ink-muted">{feed.enabled ? "On" : "Off"}</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
