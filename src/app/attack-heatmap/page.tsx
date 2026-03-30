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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ChevronDown, ChevronUp, Info } from "lucide-react";

// MITRE ATT&CK Tactics
const tactics = [
  { id: "TA0001", name: "Initial Access" },
  { id: "TA0002", name: "Execution" },
  { id: "TA0003", name: "Persistence" },
  { id: "TA0004", name: "Priv. Escalation" },
  { id: "TA0005", name: "Defense Evasion" },
  { id: "TA0006", name: "Credential Access" },
  { id: "TA0007", name: "Discovery" },
  { id: "TA0008", name: "Lateral Movement" },
  { id: "TA0009", name: "Collection" },
  { id: "TA0010", name: "Exfiltration" },
  { id: "TA0011", name: "C2" },
  { id: "TA0040", name: "Impact" },
];

// Techniques per tactic (simplified subset)
const techniquesByTactic: Record<string, { id: string; name: string; count: number }[]> = {
  TA0001: [
    { id: "T1190", name: "Exploit Public-Facing App", count: 312 },
    { id: "T1566", name: "Phishing", count: 189 },
    { id: "T1133", name: "External Remote Services", count: 47 },
    { id: "T1078", name: "Valid Accounts", count: 128 },
  ],
  TA0002: [
    { id: "T1059", name: "Command & Scripting", count: 203 },
    { id: "T1204", name: "User Execution", count: 88 },
    { id: "T1106", name: "Native API", count: 34 },
  ],
  TA0003: [
    { id: "T1547", name: "Boot/Logon Autostart", count: 76 },
    { id: "T1543", name: "Create/Modify Services", count: 45 },
    { id: "T1505", name: "Server Software Component", count: 21 },
  ],
  TA0004: [
    { id: "T1548", name: "Abuse Elevation Control", count: 39 },
    { id: "T1068", name: "Exploitation for Priv Esc", count: 62 },
  ],
  TA0005: [
    { id: "T1562", name: "Impair Defenses", count: 157 },
    { id: "T1055", name: "Process Injection", count: 93 },
    { id: "T1070", name: "Indicator Removal", count: 41 },
  ],
  TA0006: [
    { id: "T1110", name: "Brute Force", count: 847 },
    { id: "T1003", name: "OS Credential Dumping", count: 314 },
    { id: "T1558", name: "Steal Kerberos Tickets", count: 28 },
  ],
  TA0007: [
    { id: "T1083", name: "File & Directory Discovery", count: 66 },
    { id: "T1018", name: "Remote System Discovery", count: 134 },
    { id: "T1057", name: "Process Discovery", count: 52 },
  ],
  TA0008: [
    { id: "T1021", name: "Remote Services", count: 89 },
    { id: "T1534", name: "Internal Spearphishing", count: 17 },
  ],
  TA0009: [
    { id: "T1005", name: "Data from Local System", count: 43 },
    { id: "T1114", name: "Email Collection", count: 31 },
  ],
  TA0010: [
    { id: "T1041", name: "Exfil over C2 Channel", count: 78 },
    { id: "T1567", name: "Exfil over Web Service", count: 312 },
  ],
  TA0011: [
    { id: "T1571", name: "Non-Standard Port", count: 523 },
    { id: "T1573", name: "Encrypted Channel", count: 287 },
    { id: "T1090", name: "Proxy", count: 164 },
    { id: "T1102", name: "Web Service", count: 98 },
  ],
  TA0040: [
    { id: "T1486", name: "Data Encrypted (Ransom)", count: 312 },
    { id: "T1491", name: "Defacement", count: 19 },
    { id: "T1498", name: "Network DoS", count: 74 },
  ],
};

const MAX_COUNT = 900;

function getHeatColor(count: number, maxCount: number): { bg: string; text: string } {
  const ratio = count / maxCount;
  if (ratio === 0) return { bg: "var(--raised)", text: "var(--ink-ghost)" };
  if (ratio < 0.1) return { bg: "var(--info-dim)", text: "var(--info)" };
  if (ratio < 0.25) return { bg: "rgba(37, 99, 235, 0.25)", text: "var(--info)" };
  if (ratio < 0.4) return { bg: "var(--medium-dim)", text: "var(--medium)" };
  if (ratio < 0.6) return { bg: "rgba(202, 138, 4, 0.3)", text: "var(--medium)" };
  if (ratio < 0.75) return { bg: "var(--high-dim)", text: "var(--high)" };
  if (ratio < 0.9) return { bg: "rgba(234, 88, 12, 0.3)", text: "var(--high)" };
  return { bg: "var(--critical-dim)", text: "var(--critical)" };
}

export default function AttackHeatmapPage() {
  const [timeRange, setTimeRange] = useState("30d");
  const [hoveredTechnique, setHoveredTechnique] = useState<{ id: string; name: string; count: number } | null>(null);
  const [sortBy, setSortBy] = useState<"count" | "id">("count");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");

  const totalTechniques = Object.values(techniquesByTactic).reduce((acc, t) => acc + t.length, 0);
  const totalDetections = Object.values(techniquesByTactic).reduce(
    (acc, ts) => acc + ts.reduce((s, t) => s + t.count, 0),
    0
  );
  const topTechnique = Object.values(techniquesByTactic)
    .flat()
    .sort((a, b) => b.count - a.count)[0];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <Badge variant="outline" className="border-line-dim bg-panel text-ink-muted">Intelligence</Badge>
          <div>
            <h1 className="font-display text-2xl font-bold tracking-tight text-ink-bright">ATT&CK Heatmap</h1>
            <p className="mt-1 max-w-3xl text-base text-ink-muted">
              MITRE ATT&CK technique heatmap based on IoC co-occurrence and enrichment data. Hover cells for details.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-28 bg-panel border-line-dim">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 90 days</SelectItem>
              <SelectItem value="all">All time</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: "Tactics Covered", value: tactics.length, color: "var(--token)" },
          { label: "Techniques Detected", value: totalTechniques, color: "var(--info)" },
          { label: "Total Detections", value: totalDetections.toLocaleString(), color: "var(--high)" },
          { label: "Top Technique", value: topTechnique.id, color: "var(--critical)" },
        ].map(({ label, value, color }) => (
          <div key={label} className="rounded-xl border border-line-dim bg-panel p-3 shadow-[var(--shadow-card)]">
            <div className="text-xs text-ink-muted">{label}</div>
            <div className="mt-1 font-mono text-2xl font-bold" style={{ color }}>{value}</div>
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4">
        <span className="text-xs text-ink-muted">Intensity:</span>
        {[
          { label: "None", color: "var(--raised)", text: "var(--ink-ghost)" },
          { label: "Low", color: "var(--info-dim)", text: "var(--info)" },
          { label: "Medium", color: "var(--medium-dim)", text: "var(--medium)" },
          { label: "High", color: "var(--high-dim)", text: "var(--high)" },
          { label: "Critical", color: "var(--critical-dim)", text: "var(--critical)" },
        ].map(({ label, color }) => (
          <div key={label} className="flex items-center gap-1.5">
            <div className="h-3 w-6 rounded-sm border border-line-dim" style={{ backgroundColor: color }} />
            <span className="text-xs text-ink-muted">{label}</span>
          </div>
        ))}
      </div>

      {/* ATT&CK Matrix */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle>MITRE ATT&CK Matrix</CardTitle>
          <CardDescription>Technique frequency heatmap — hover cells to see details, click to filter in IoC Explorer</CardDescription>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <div className="min-w-[900px]">
            {/* Tactic headers */}
            <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${tactics.length}, 1fr)` }}>
              {tactics.map((tactic) => (
                <div key={tactic.id} className="rounded-t border border-line-dim bg-raised px-2 py-2 text-center">
                  <div className="font-mono text-xs text-token">{tactic.id}</div>
                  <div className="mt-0.5 text-xs font-medium text-ink-dim leading-tight">{tactic.name}</div>
                </div>
              ))}
            </div>

            {/* Technique cells */}
            {Array.from({ length: Math.max(...tactics.map((t) => (techniquesByTactic[t.id] || []).length)) }).map((_, rowIndex) => (
              <div key={rowIndex} className="grid gap-2 mt-1" style={{ gridTemplateColumns: `repeat(${tactics.length}, 1fr)` }}>
                {tactics.map((tactic) => {
                  const technique = (techniquesByTactic[tactic.id] || [])[rowIndex];
                  if (!technique) return <div key={tactic.id} className="h-12" />;
                  const { bg, text } = getHeatColor(technique.count, MAX_COUNT);
                  return (
                    <div
                      key={technique.id}
                      className="relative h-12 cursor-pointer rounded border border-line-dim px-1.5 py-1 transition-all duration-150 hover:scale-[1.04] hover:shadow-[var(--shadow-card)] hover:z-10"
                      style={{ backgroundColor: bg }}
                      onMouseEnter={() => setHoveredTechnique(technique)}
                      onMouseLeave={() => setHoveredTechnique(null)}
                    >
                      <div className="font-mono text-xs font-semibold" style={{ color: text }}>{technique.id}</div>
                      <div className="text-[10px] leading-tight" style={{ color: text, opacity: 0.8 }} title={technique.name}>
                        {technique.name.length > 18 ? technique.name.slice(0, 16) + "…" : technique.name}
                      </div>
                      {hoveredTechnique?.id === technique.id && (
                        <div className="absolute bottom-full left-0 z-20 mb-1 w-44 rounded border border-line-dim bg-panel p-2 shadow-[var(--shadow-card)] pointer-events-none">
                          <div className="font-mono text-xs font-bold text-token">{technique.id}</div>
                          <div className="text-xs text-ink-base mt-0.5">{technique.name}</div>
                          <div className="mt-1.5 font-mono text-sm font-semibold" style={{ color: text }}>
                            {technique.count.toLocaleString()} detections
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Top techniques table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Top Techniques Ranking</CardTitle>
              <CardDescription>Sorted by detection count — click column header to sort</CardDescription>
            </div>
            <Button variant="ghost" size="sm">
              <Info className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {Object.values(techniquesByTactic)
              .flat()
              .sort((a, b) => {
                const dir = sortDir === "desc" ? -1 : 1;
                return sortBy === "count" ? dir * (b.count - a.count) : dir * a.id.localeCompare(b.id);
              })
              .slice(0, 10)
              .map((tech, i) => {
                const { bg, text } = getHeatColor(tech.count, MAX_COUNT);
                return (
                  <div key={tech.id} className="flex items-center gap-3 rounded-lg bg-raised p-3">
                    <div className="font-mono text-sm text-ink-ghost w-6 text-right">{i + 1}</div>
                    <div className="rounded bg-token-dim px-2 py-0.5 font-mono text-sm text-token w-20 shrink-0 text-center">{tech.id}</div>
                    <div className="flex-1 text-sm text-ink-base">{tech.name}</div>
                    <div className="w-32 h-1.5 rounded-full bg-[var(--line-dim)]">
                      <div className="h-full rounded-full" style={{ width: `${(tech.count / MAX_COUNT) * 100}%`, backgroundColor: text }} />
                    </div>
                    <div className="font-mono text-sm font-semibold w-16 text-right" style={{ color: text }}>
                      {tech.count.toLocaleString()}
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
