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
  AlertTriangle,
  CheckCircle,
  Clock,
  ExternalLink,
  Filter,
  Globe,
  Hash,
  Link,
  RefreshCw,
  Search,
  Zap,
} from "lucide-react";

type AlertSeverity = "critical" | "high" | "medium" | "low" | "info";

interface IncomingAlert {
  id: string;
  source: string;
  severity: AlertSeverity;
  iocType: string;
  iocValue: string;
  payload: string;
  status: "pending" | "processing" | "enriched" | "failed";
  receivedAt: string;
  linkedInvestigation: string | null;
}

const mockAlerts: IncomingAlert[] = [
  {
    id: "ALT-001",
    source: "NIDS-Webhook",
    severity: "critical",
    iocType: "ip",
    iocValue: "185.220.101.47",
    payload: "POST /api/webhook/nids",
    status: "enriched",
    receivedAt: "2 min ago",
    linkedInvestigation: "INV-042",
  },
  {
    id: "ALT-002",
    source: "Firewall-SIEM",
    severity: "high",
    iocType: "domain",
    iocValue: "evil-cdn-dist.net",
    payload: "POST /api/webhook/siem",
    status: "processing",
    receivedAt: "5 min ago",
    linkedInvestigation: null,
  },
  {
    id: "ALT-003",
    source: "Abuse.ch Feed",
    severity: "high",
    iocType: "url",
    iocValue: "http://malware-drop.xyz/payload.exe",
    payload: "Feed Auto-Pull",
    status: "enriched",
    receivedAt: "18 min ago",
    linkedInvestigation: "INV-039",
  },
  {
    id: "ALT-004",
    source: "Partner ISAC",
    severity: "medium",
    iocType: "hash",
    iocValue: "a1b2c3d4e5f67890...",
    payload: "STIX 2.1 Bundle",
    status: "pending",
    receivedAt: "34 min ago",
    linkedInvestigation: null,
  },
  {
    id: "ALT-005",
    source: "OTX Pulse",
    severity: "medium",
    iocType: "ip",
    iocValue: "45.33.32.156",
    payload: "Feed Auto-Pull",
    status: "enriched",
    receivedAt: "1h ago",
    linkedInvestigation: null,
  },
  {
    id: "ALT-006",
    source: "NIDS-Webhook",
    severity: "low",
    iocType: "domain",
    iocValue: "cdn-update-check.com",
    payload: "POST /api/webhook/nids",
    status: "failed",
    receivedAt: "2h ago",
    linkedInvestigation: null,
  },
  {
    id: "ALT-007",
    source: "Manual Submission",
    severity: "info",
    iocType: "email",
    iocValue: "attacker@phishing-ops.io",
    payload: "Form Submission",
    status: "enriched",
    receivedAt: "3h ago",
    linkedInvestigation: "INV-038",
  },
];

const statusConfig = {
  pending: { label: "Pending", color: "bg-[var(--medium-dim)] text-[var(--medium)]", icon: Clock },
  processing: { label: "Processing", color: "bg-[var(--info-dim)] text-[var(--info)]", icon: RefreshCw },
  enriched: { label: "Enriched", color: "bg-[var(--low-dim)] text-[var(--low)]", icon: CheckCircle },
  failed: { label: "Failed", color: "bg-[var(--critical-dim)] text-[var(--critical)]", icon: AlertTriangle },
};

const iocTypeIcons: Record<string, React.ElementType> = {
  ip: Globe,
  domain: Hash,
  url: Link,
  hash: Hash,
  email: Zap,
};

export default function IncomingAlertsPage() {
  const [search, setSearch] = useState("");
  const [severityFilter, setSeverityFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sourceFilter, setSourceFilter] = useState("all");

  const filtered = mockAlerts.filter((a) => {
    const matchSearch =
      a.iocValue.toLowerCase().includes(search.toLowerCase()) ||
      a.source.toLowerCase().includes(search.toLowerCase()) ||
      a.id.toLowerCase().includes(search.toLowerCase());
    const matchSeverity = severityFilter === "all" || a.severity === severityFilter;
    const matchStatus = statusFilter === "all" || a.status === statusFilter;
    const matchSource = sourceFilter === "all" || a.source === sourceFilter;
    return matchSearch && matchSeverity && matchStatus && matchSource;
  });

  const pendingCount = mockAlerts.filter((a) => a.status === "pending").length;
  const processingCount = mockAlerts.filter((a) => a.status === "processing").length;
  const failedCount = mockAlerts.filter((a) => a.status === "failed").length;
  const criticalCount = mockAlerts.filter((a) => a.severity === "critical").length;

  const sources = Array.from(new Set(mockAlerts.map((a) => a.source)));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <Badge variant="outline" className="border-line-dim bg-panel text-ink-muted">Ingestion</Badge>
          <div>
            <h1 className="font-display text-2xl font-bold tracking-tight text-ink-bright">Incoming Alerts</h1>
            <p className="mt-1 max-w-3xl text-base text-ink-muted">
              Queue for webhook payloads and external alert intake before analysts pivot into the linked IoC or investigation context.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-critical opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-critical" />
          </span>
          <span className="text-sm text-ink-muted font-mono">Live Queue</span>
        </div>
      </div>

      {/* Status summary cards */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: "Pending", value: pendingCount, color: "var(--medium)", icon: Clock },
          { label: "Processing", value: processingCount, color: "var(--info)", icon: RefreshCw },
          { label: "Failed", value: failedCount, color: "var(--critical)", icon: AlertTriangle },
          { label: "Critical Alerts", value: criticalCount, color: "var(--critical)", icon: Zap },
        ].map(({ label, value, color, icon: Icon }) => (
          <div key={label} className="rounded-xl border border-line-dim bg-panel p-4 shadow-[var(--shadow-card)]">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-ink-muted">{label}</span>
              <Icon className="h-4 w-4" style={{ color }} />
            </div>
            <div className="font-mono text-2xl font-bold" style={{ color }}>{value}</div>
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
                placeholder="Search by ID, value, source..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9 bg-raised border-line-dim"
              />
            </div>
            <Filter className="h-4 w-4 text-ink-muted" />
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
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="processing">Processing</SelectItem>
                <SelectItem value="enriched">Enriched</SelectItem>
                <SelectItem value="failed">Failed</SelectItem>
              </SelectContent>
            </Select>
            <Select value={sourceFilter} onValueChange={setSourceFilter}>
              <SelectTrigger className="w-44 bg-raised border-line-dim">
                <SelectValue placeholder="Source" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Sources</SelectItem>
                {sources.map((s) => (
                  <SelectItem key={s} value={s}>{s}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <div className="ml-auto text-xs text-ink-muted tabular-nums">
              {filtered.length} of {mockAlerts.length} alerts
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Alerts table */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle>Alert Queue</CardTitle>
          <CardDescription>Incoming payloads from webhooks, feed pulls, and partner channels</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="border-line-dim hover:bg-transparent">
                <TableHead>Alert ID</TableHead>
                <TableHead>Severity</TableHead>
                <TableHead>IoC</TableHead>
                <TableHead>Source</TableHead>
                <TableHead>Payload</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Time</TableHead>
                <TableHead>Investigation</TableHead>
                <TableHead />
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((alert) => {
                const StatusConfig = statusConfig[alert.status];
                const StatusIcon = StatusConfig.icon;
                const IocIcon = iocTypeIcons[alert.iocType] ?? Hash;
                return (
                  <TableRow key={alert.id} className="border-line-subtle hover:bg-raised transition-colors">
                    <TableCell>
                      <span className="font-mono text-xs text-ink-dim">{alert.id}</span>
                    </TableCell>
                    <TableCell>
                      <Badge variant={alert.severity}>{alert.severity}</Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1.5">
                        <IocIcon className="h-3.5 w-3.5 text-token shrink-0" />
                        <span className="font-mono text-sm text-token max-w-[160px] truncate">{alert.iocValue}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-ink-dim">{alert.source}</TableCell>
                    <TableCell>
                      <span className="font-mono text-xs text-ink-muted">{alert.payload}</span>
                    </TableCell>
                    <TableCell>
                      <span className={`inline-flex items-center gap-1.5 rounded px-2 py-0.5 text-xs font-medium ${StatusConfig.color}`}>
                        <StatusIcon className="h-3 w-3" />
                        {StatusConfig.label}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1 text-xs text-ink-muted">
                        <Clock className="h-3 w-3" />{alert.receivedAt}
                      </div>
                    </TableCell>
                    <TableCell>
                      {alert.linkedInvestigation ? (
                        <span className="inline-flex items-center gap-1 rounded bg-token-dim px-2 py-0.5 font-mono text-xs text-token">
                          {alert.linkedInvestigation}
                        </span>
                      ) : (
                        <span className="text-xs text-ink-ghost">—</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <Button variant="ghost" size="sm" className="h-7 px-2">
                        <ExternalLink className="h-3.5 w-3.5" />
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
