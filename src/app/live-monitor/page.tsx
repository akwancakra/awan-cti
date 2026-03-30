import { useState, useEffect } from "react";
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
  Activity,
  AlertTriangle,
  Globe,
  Hash,
  Link,
  Pause,
  Play,
  RefreshCw,
  Shield,
  TrendingUp,
  Zap,
} from "lucide-react";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

type Severity = "critical" | "high" | "medium" | "low" | "info";

interface LiveIoc {
  id: string;
  value: string;
  type: string;
  severity: Severity;
  score: number;
  source: string;
  timestamp: string;
  new: boolean;
}

const initialTicker: LiveIoc[] = [
  { id: "1", value: "185.220.101.47", type: "ip", severity: "critical", score: 94, source: "NIDS-Webhook", timestamp: "00:12", new: true },
  { id: "2", value: "evil-cdn-dist.net", type: "domain", severity: "high", score: 87, source: "Abuse.ch", timestamp: "00:48", new: true },
  { id: "3", value: "http://malware-drop.xyz/p.exe", type: "url", severity: "critical", score: 91, source: "URLhaus", timestamp: "01:15", new: false },
  { id: "4", value: "a1b2c3d4e5f67890...", type: "hash", severity: "high", score: 76, source: "VirusTotal", timestamp: "02:03", new: false },
  { id: "5", value: "attacker@phishing.io", type: "email", severity: "medium", score: 62, source: "Manual", timestamp: "03:22", new: false },
  { id: "6", value: "45.33.32.156", type: "ip", severity: "medium", score: 48, source: "Shodan", timestamp: "04:11", new: false },
  { id: "7", value: "cdn-update-check.com", type: "domain", severity: "low", score: 31, source: "MISP", timestamp: "05:45", new: false },
  { id: "8", value: "192.168.45.201", type: "ip", severity: "info", score: 19, source: "Manual", timestamp: "06:30", new: false },
];

const sparkData = [
  { t: "00:00", rate: 4 },
  { t: "00:05", rate: 7 },
  { t: "00:10", rate: 12 },
  { t: "00:15", rate: 9 },
  { t: "00:20", rate: 15 },
  { t: "00:25", rate: 8 },
  { t: "00:30", rate: 21 },
  { t: "00:35", rate: 18 },
  { t: "00:40", rate: 11 },
  { t: "00:45", rate: 24 },
  { t: "00:50", rate: 16 },
  { t: "00:55", rate: 19 },
];

const feedHealth = [
  { name: "Abuse.ch Feodo", rate: 42, latency: "1.2s", status: "ok" },
  { name: "Abuse.ch URLhaus", rate: 156, latency: "0.8s", status: "ok" },
  { name: "AlienVault OTX", rate: 28, latency: "2.1s", status: "ok" },
  { name: "MISP Feed", rate: 0, latency: "—", status: "stale" },
  { name: "Shodan Streams", rate: 12, latency: "3.4s", status: "degraded" },
];

const thresholds = [
  { label: "IoC/min (now)", value: 24, max: 60, warn: 40, color: "var(--low)" },
  { label: "Queue Backlog", value: 147, max: 500, warn: 300, color: "var(--medium)" },
  { label: "Enrichment Load", value: 72, max: 100, warn: 80, color: "var(--high)" },
  { label: "Failed Jobs", value: 3, max: 20, warn: 10, color: "var(--low)" },
];

const iconMap: Record<string, React.ElementType> = {
  ip: Globe,
  domain: Hash,
  url: Link,
  hash: Hash,
  email: Zap,
};

const chartConfig = {
  rate: { label: "IoC/min", color: "var(--chart-1)" },
};

export default function LiveMonitorPage() {
  const [paused, setPaused] = useState(false);
  const [ticker, setTicker] = useState(initialTicker);
  const [flashIds, setFlashIds] = useState<Set<string>>(new Set(["1", "2"]));

  useEffect(() => {
    if (paused) return;
    const interval = setInterval(() => {
      const types = ["ip", "domain", "url", "hash", "email"];
      const severities: Severity[] = ["critical", "high", "medium", "low", "info"];
      const sources = ["NIDS-Webhook", "Abuse.ch", "URLhaus", "Shodan", "Manual"];
      const values = ["198.51.100.1", "fresh-malware.net", "http://drop.evil/x", "deadbeef12345678...", "new@evil.org"];

      const newItem: LiveIoc = {
        id: Date.now().toString(),
        value: values[Math.floor(Math.random() * values.length)],
        type: types[Math.floor(Math.random() * types.length)],
        severity: severities[Math.floor(Math.random() * 3)] as Severity,
        score: Math.floor(Math.random() * 60) + 40,
        source: sources[Math.floor(Math.random() * sources.length)],
        timestamp: new Date().toLocaleTimeString("en-US", { hour12: false, hour: "2-digit", minute: "2-digit", second: "2-digit" }),
        new: true,
      };

      setFlashIds(new Set([newItem.id]));
      setTicker((prev) => [newItem, ...prev.slice(0, 11)]);

      setTimeout(() => {
        setFlashIds(new Set());
        setTicker((prev) => prev.map((i) => ({ ...i, new: false })));
      }, 1500);
    }, 3000);
    return () => clearInterval(interval);
  }, [paused]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <Badge variant="outline" className="border-line-dim bg-panel text-ink-muted">Operations</Badge>
          <div>
            <h1 className="font-display text-2xl font-bold tracking-tight text-ink-bright">Live Monitor</h1>
            <p className="mt-1 max-w-3xl text-base text-ink-muted">
              Real-time operational canvas for alert spikes, feed freshness, and continuously arriving indicators.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {!paused && (
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-low opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-low" />
            </span>
          )}
          <span className="font-mono text-sm text-ink-muted">{paused ? "Paused" : "Live"}</span>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setPaused(!paused)}
            className="gap-1.5"
          >
            {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
            {paused ? "Resume" : "Pause"}
          </Button>
        </div>
      </div>

      {/* Threshold widgets */}
      <div className="grid grid-cols-4 gap-3">
        {thresholds.map(({ label, value, max, warn, color }) => {
          const pct = Math.min((value / max) * 100, 100);
          const isWarn = value >= warn;
          return (
            <div key={label} className="rounded-xl border border-line-dim bg-panel p-4 shadow-[var(--shadow-card)]">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs text-ink-muted">{label}</span>
                {isWarn && <AlertTriangle className="h-3.5 w-3.5 text-medium" />}
              </div>
              <div className="font-mono text-2xl font-bold" style={{ color: isWarn ? "var(--high)" : color }}>
                {value.toLocaleString()}
              </div>
              <div className="mt-3 h-1 rounded-full bg-[var(--line-dim)]">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${pct}%`, backgroundColor: isWarn ? "var(--high)" : color }}
                />
              </div>
              <div className="mt-1 flex justify-between text-xs text-ink-ghost">
                <span>0</span>
                <span>{max.toLocaleString()}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Ingest Rate Chart + Feed Health */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-4 w-4 text-token" />
                  Ingestion Rate (last 60 min)
                </CardTitle>
                <CardDescription>IoCs per minute across all active feeds</CardDescription>
              </div>
              <Badge variant="outline" className="font-mono text-xs border-line-dim">
                {sparkData.at(-1)?.rate} ioc/min
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[160px] w-full">
              <AreaChart data={sparkData}>
                <defs>
                  <linearGradient id="rateGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--chart-1)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="var(--chart-1)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--line-subtle)" />
                <XAxis dataKey="t" tickLine={false} axisLine={false} tick={{ fill: "var(--ink-muted)", fontSize: 11, fontFamily: "Geist Mono Variable" }} />
                <YAxis tickLine={false} axisLine={false} tick={{ fill: "var(--ink-muted)", fontSize: 11, fontFamily: "Geist Mono Variable" }} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Area type="monotone" dataKey="rate" stroke="var(--chart-1)" strokeWidth={2} fill="url(#rateGrad)" />
              </AreaChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-token" />
              Feed Health
            </CardTitle>
            <CardDescription>Source freshness and throughput</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {feedHealth.map((feed) => (
              <div key={feed.name} className="flex items-center justify-between rounded-lg bg-raised p-2.5">
                <div className="flex items-center gap-2">
                  <div
                    className="h-1.5 w-1.5 rounded-full"
                    style={{
                      backgroundColor:
                        feed.status === "ok"
                          ? "var(--low)"
                          : feed.status === "degraded"
                          ? "var(--medium)"
                          : "var(--critical)",
                    }}
                  />
                  <span className="text-xs text-ink-dim">{feed.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  {feed.rate > 0 ? (
                    <span className="font-mono text-xs text-token">{feed.rate}/m</span>
                  ) : (
                    <span className="font-mono text-xs text-critical">stale</span>
                  )}
                  {feed.latency !== "—" && (
                    <span className="font-mono text-xs text-ink-ghost">{feed.latency}</span>
                  )}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Live IoC ticker */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-token" />
                Live IoC Stream
              </CardTitle>
              <CardDescription>Real-time indicator arrivals — newest first</CardDescription>
            </div>
            <Button variant="ghost" size="sm" onClick={() => setTicker(initialTicker)} className="gap-1.5">
              <RefreshCw className="h-3.5 w-3.5" /> Reset
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y divide-[var(--line-subtle)]">
            {ticker.map((ioc) => {
              const Icon = iconMap[ioc.type] ?? Globe;
              const isFlashing = flashIds.has(ioc.id);
              const severityColorMap: Record<Severity, string> = {
                critical: "var(--critical)",
                high: "var(--high)",
                medium: "var(--medium)",
                low: "var(--low)",
                info: "var(--info)",
              };
              return (
                <div
                  key={ioc.id}
                  className="flex items-center justify-between px-4 py-3 transition-all duration-500"
                  style={{
                    backgroundColor: isFlashing ? "var(--token-dim)" : "transparent",
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-7 w-7 items-center justify-center rounded bg-raised">
                      <Icon className="h-3.5 w-3.5 text-token" />
                    </div>
                    <div>
                      <div className="font-mono text-sm text-token">{ioc.value}</div>
                      <div className="text-xs text-ink-muted">{ioc.source} · {ioc.timestamp}</div>
                    </div>
                    {isFlashing && (
                      <span className="rounded bg-token-dim px-1.5 py-0.5 text-xs font-medium text-token animate-pulse">
                        NEW
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm font-semibold" style={{ color: severityColorMap[ioc.severity] }}>
                      {ioc.score}
                    </span>
                    <Badge variant={ioc.severity}>{ioc.severity}</Badge>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
