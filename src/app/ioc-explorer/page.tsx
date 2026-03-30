import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Search,
  Filter,
  ChevronDown,
  ChevronRight,
  Globe,
  Hash,
  Link,
  Mail,
  Cpu,
  Shield,
  Clock,
  Download,
  RefreshCw,
} from "lucide-react";

type Severity = "critical" | "high" | "medium" | "low" | "info";
type IocType = "ip" | "domain" | "url" | "hash" | "email";

interface Ioc {
  id: string;
  value: string;
  type: IocType;
  score: number;
  severity: Severity;
  status: "active" | "stale" | "whitelisted";
  source: string;
  country: string;
  tlp: "WHITE" | "GREEN" | "AMBER" | "RED";
  firstSeen: string;
  lastSeen: string;
  technique: string;
}

const mockIocs: Ioc[] = [
  { id: "1", value: "185.220.101.47", type: "ip", score: 94, severity: "critical", status: "active", source: "Abuse.ch Feodo", country: "DE", tlp: "AMBER", firstSeen: "2h ago", lastSeen: "5m ago", technique: "T1110" },
  { id: "2", value: "evil-cdn-dist.net", type: "domain", score: 87, severity: "high", status: "active", source: "OTX Pulse", country: "RU", tlp: "GREEN", firstSeen: "6h ago", lastSeen: "12m ago", technique: "T1583.001" },
  { id: "3", value: "a1b2c3d4e5f67890abcdef1234567890", type: "hash", score: 76, severity: "high", status: "active", source: "VirusTotal", country: "—", tlp: "AMBER", firstSeen: "1d ago", lastSeen: "2h ago", technique: "T1486" },
  { id: "4", value: "http://malware-drop.xyz/payload.exe", type: "url", score: 91, severity: "critical", status: "active", source: "URLhaus", country: "CN", tlp: "RED", firstSeen: "3h ago", lastSeen: "1m ago", technique: "T1567" },
  { id: "5", value: "attacker@phishing-ops.io", type: "email", score: 62, severity: "medium", status: "active", source: "Manual", country: "NG", tlp: "GREEN", firstSeen: "12h ago", lastSeen: "4h ago", technique: "T1566" },
  { id: "6", value: "45.33.32.156", type: "ip", score: 48, severity: "medium", status: "active", source: "Shodan", country: "US", tlp: "WHITE", firstSeen: "2d ago", lastSeen: "6h ago", technique: "T1571" },
  { id: "7", value: "cdn-update-check.com", type: "domain", score: 31, severity: "low", status: "stale", source: "MISP Feed", country: "NL", tlp: "GREEN", firstSeen: "7d ago", lastSeen: "2d ago", technique: "T1583" },
  { id: "8", value: "192.168.malicious.proxy", type: "ip", score: 19, severity: "info", status: "whitelisted", source: "Manual", country: "FR", tlp: "WHITE", firstSeen: "14d ago", lastSeen: "7d ago", technique: "—" },
];

const typeIcons: Record<IocType, React.ElementType> = {
  ip: Globe,
  domain: Cpu,
  url: Link,
  hash: Hash,
  email: Mail,
};

const tlpColors: Record<string, string> = {
  WHITE: "bg-[var(--raised)] text-[var(--ink-dim)] border border-[var(--line-dim)]",
  GREEN: "bg-[var(--low-dim)] text-[var(--low)]",
  AMBER: "bg-[var(--medium-dim)] text-[var(--medium)]",
  RED: "bg-[var(--critical-dim)] text-[var(--critical)]",
};

const statusColors: Record<string, string> = {
  active: "bg-[var(--low-dim)] text-[var(--low)]",
  stale: "bg-[var(--medium-dim)] text-[var(--medium)]",
  whitelisted: "bg-[var(--raised)] text-[var(--ink-muted)] border border-[var(--line-dim)]",
};

function ScoreBar({ score, severity }: { score: number; severity: Severity }) {
  const colorMap: Record<Severity, string> = {
    critical: "var(--critical)",
    high: "var(--high)",
    medium: "var(--medium)",
    low: "var(--low)",
    info: "var(--info)",
  };
  return (
    <div className="flex items-center gap-2">
      <div className="w-16 h-1.5 rounded-full bg-[var(--line-dim)]">
        <div
          className="h-full rounded-full transition-all duration-300"
          style={{ width: `${score}%`, backgroundColor: colorMap[severity] }}
        />
      </div>
      <span className="font-mono text-sm font-semibold" style={{ color: colorMap[severity] }}>
        {score}
      </span>
    </div>
  );
}

export default function IocExplorerPage() {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [severityFilter, setSeverityFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [expandedRow, setExpandedRow] = useState<string | null>(null);

  const filtered = mockIocs.filter((ioc) => {
    const matchSearch =
      ioc.value.toLowerCase().includes(search.toLowerCase()) ||
      ioc.source.toLowerCase().includes(search.toLowerCase());
    const matchType = typeFilter === "all" || ioc.type === typeFilter;
    const matchSeverity = severityFilter === "all" || ioc.severity === severityFilter;
    const matchStatus = statusFilter === "all" || ioc.status === statusFilter;
    return matchSearch && matchType && matchSeverity && matchStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <Badge variant="outline" className="border-line-dim bg-panel text-ink-muted">Intelligence</Badge>
          <div>
            <h1 className="font-display text-2xl font-bold tracking-tight text-ink-bright">IoC Explorer</h1>
            <p className="mt-1 max-w-3xl text-base text-ink-muted">
              Primary analyst workspace for filtering, sorting, and drilling into indicators across feeds, webhook events, and manual submissions.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Button variant="ghost" size="sm" className="gap-1.5">
            <RefreshCw className="h-3.5 w-3.5" /> Refresh
          </Button>
          <Button variant="outline" size="sm" className="gap-1.5">
            <Download className="h-3.5 w-3.5" /> Export
          </Button>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-5 gap-3">
        {[
          { label: "Total IoCs", value: mockIocs.length, color: "var(--token)" },
          { label: "Critical", value: mockIocs.filter(i => i.severity === "critical").length, color: "var(--critical)" },
          { label: "High", value: mockIocs.filter(i => i.severity === "high").length, color: "var(--high)" },
          { label: "Active", value: mockIocs.filter(i => i.status === "active").length, color: "var(--low)" },
          { label: "Stale", value: mockIocs.filter(i => i.status === "stale").length, color: "var(--medium)" },
        ].map((stat) => (
          <div key={stat.label} className="rounded-xl border border-line-dim bg-panel p-3 shadow-[var(--shadow-card)]">
            <div className="font-mono text-2xl font-bold" style={{ color: stat.color }}>{stat.value}</div>
            <div className="mt-0.5 text-xs text-ink-muted">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-muted" />
              <Input
                placeholder="Search by value, source..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9 bg-raised border-line-dim"
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-ink-muted" />
            </div>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-32 bg-raised border-line-dim">
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="ip">IP</SelectItem>
                <SelectItem value="domain">Domain</SelectItem>
                <SelectItem value="url">URL</SelectItem>
                <SelectItem value="hash">Hash</SelectItem>
                <SelectItem value="email">Email</SelectItem>
              </SelectContent>
            </Select>
            <Select value={severityFilter} onValueChange={setSeverityFilter}>
              <SelectTrigger className="w-36 bg-raised border-line-dim">
                <SelectValue placeholder="Severity" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Severity</SelectItem>
                <SelectItem value="critical">Critical</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="low">Low</SelectItem>
                <SelectItem value="info">Info</SelectItem>
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-36 bg-raised border-line-dim">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="stale">Stale</SelectItem>
                <SelectItem value="whitelisted">Whitelisted</SelectItem>
              </SelectContent>
            </Select>
            <div className="ml-auto text-xs text-ink-muted tabular-nums">
              {filtered.length} of {mockIocs.length} indicators
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Table */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle>Indicators of Compromise</CardTitle>
          <CardDescription>Click any row to expand enrichment details</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="border-line-dim hover:bg-transparent">
                <TableHead className="w-8" />
                <TableHead>Type</TableHead>
                <TableHead>Value</TableHead>
                <TableHead>Score</TableHead>
                <TableHead>Severity</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Source</TableHead>
                <TableHead>TLP</TableHead>
                <TableHead>Country</TableHead>
                <TableHead>Last Seen</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((ioc) => {
                const Icon = typeIcons[ioc.type];
                const isExpanded = expandedRow === ioc.id;
                return (
                  <>
                    <TableRow
                      key={ioc.id}
                      className="border-line-subtle cursor-pointer transition-colors hover:bg-raised"
                      onClick={() => setExpandedRow(isExpanded ? null : ioc.id)}
                    >
                      <TableCell className="w-8 pr-0">
                        {isExpanded ? (
                          <ChevronDown className="h-4 w-4 text-ink-muted" />
                        ) : (
                          <ChevronRight className="h-4 w-4 text-ink-muted" />
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1.5">
                          <Icon className="h-3.5 w-3.5 text-token" />
                          <span className="text-xs uppercase font-mono text-ink-muted">{ioc.type}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="font-mono text-sm text-token">{ioc.value}</span>
                      </TableCell>
                      <TableCell>
                        <ScoreBar score={ioc.score} severity={ioc.severity} />
                      </TableCell>
                      <TableCell>
                        <Badge variant={ioc.severity}>{ioc.severity}</Badge>
                      </TableCell>
                      <TableCell>
                        <span className={`inline-flex items-center rounded px-2 py-0.5 text-xs font-medium ${statusColors[ioc.status]}`}>
                          {ioc.status}
                        </span>
                      </TableCell>
                      <TableCell className="text-sm text-ink-dim">{ioc.source}</TableCell>
                      <TableCell>
                        <span className={`inline-flex items-center rounded px-2 py-0.5 text-xs font-mono font-semibold ${tlpColors[ioc.tlp]}`}>
                          {ioc.tlp}
                        </span>
                      </TableCell>
                      <TableCell className="font-mono text-xs text-ink-muted">{ioc.country}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1 text-xs text-ink-muted">
                          <Clock className="h-3 w-3" />{ioc.lastSeen}
                        </div>
                      </TableCell>
                    </TableRow>
                    {isExpanded && (
                      <TableRow key={`${ioc.id}-expanded`} className="border-line-subtle bg-raised hover:bg-raised">
                        <TableCell colSpan={10} className="py-4 px-6">
                          <div className="grid grid-cols-4 gap-4">
                            <div className="space-y-1">
                              <div className="text-xs font-medium text-ink-muted uppercase tracking-wider">ATT&CK Technique</div>
                              <div className="rounded bg-token-dim px-2 py-1 font-mono text-sm text-token inline-block">{ioc.technique}</div>
                            </div>
                            <div className="space-y-1">
                              <div className="text-xs font-medium text-ink-muted uppercase tracking-wider">First Seen</div>
                              <div className="text-sm text-ink-base">{ioc.firstSeen}</div>
                            </div>
                            <div className="space-y-1">
                              <div className="text-xs font-medium text-ink-muted uppercase tracking-wider">Enrichment Sources</div>
                              <div className="flex flex-wrap gap-1">
                                {["VirusTotal", "AbuseIPDB", "Shodan"].map(s => (
                                  <span key={s} className="rounded border border-line-dim bg-panel px-1.5 py-0.5 text-xs text-ink-dim">{s}</span>
                                ))}
                              </div>
                            </div>
                            <div className="space-y-1">
                              <div className="text-xs font-medium text-ink-muted uppercase tracking-wider">Actions</div>
                              <div className="flex gap-2">
                                <Button variant="outline" size="sm">Enrich</Button>
                                <Button variant="outline" size="sm">Investigate</Button>
                              </div>
                            </div>
                          </div>
                        </TableCell>
                      </TableRow>
                    )}
                  </>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
