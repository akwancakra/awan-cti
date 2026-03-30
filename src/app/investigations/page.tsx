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
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  BookOpen,
  Calendar,
  CheckCircle,
  ChevronRight,
  Clock,
  Flag,
  FolderOpen,
  Layers,
  Plus,
  Search,
  Shield,
  Tag,
  User,
} from "lucide-react";

type InvestigationStatus = "open" | "in_progress" | "resolved" | "false_positive";
type InvestigationSeverity = "critical" | "high" | "medium" | "low";

interface Investigation {
  id: string;
  title: string;
  status: InvestigationStatus;
  severity: InvestigationSeverity;
  assignee: string;
  pinnedIocs: number;
  notes: number;
  createdAt: string;
  updatedAt: string;
  tags: string[];
}

const mockInvestigations: Investigation[] = [
  {
    id: "INV-042",
    title: "Feodo Tracker C2 Infrastructure Cluster",
    status: "in_progress",
    severity: "critical",
    assignee: "Ahmad R.",
    pinnedIocs: 14,
    notes: 7,
    createdAt: "2h ago",
    updatedAt: "12m ago",
    tags: ["C2", "Banking", "T1110"],
  },
  {
    id: "INV-039",
    title: "URLhaus Malware Drop Campaign",
    status: "in_progress",
    severity: "high",
    assignee: "Siti N.",
    pinnedIocs: 8,
    notes: 3,
    createdAt: "6h ago",
    updatedAt: "45m ago",
    tags: ["Malware", "T1567"],
  },
  {
    id: "INV-038",
    title: "Phishing Kit Infrastructure — Nigerian Actor",
    status: "open",
    severity: "medium",
    assignee: "Unassigned",
    pinnedIocs: 3,
    notes: 1,
    createdAt: "12h ago",
    updatedAt: "3h ago",
    tags: ["Phishing", "T1566"],
  },
  {
    id: "INV-035",
    title: "ASN15169 Crawling Activity — False Alarm",
    status: "false_positive",
    severity: "low",
    assignee: "Budi S.",
    pinnedIocs: 2,
    notes: 4,
    createdAt: "2d ago",
    updatedAt: "1d ago",
    tags: ["Recon", "FP"],
  },
  {
    id: "INV-031",
    title: "Ransomware Hash Cluster — Conti Variant",
    status: "resolved",
    severity: "critical",
    assignee: "Ahmad R.",
    pinnedIocs: 22,
    notes: 15,
    createdAt: "5d ago",
    updatedAt: "3d ago",
    tags: ["Ransomware", "T1486", "RESOLVED"],
  },
];

const statusConfig: Record<InvestigationStatus, { label: string; color: string; icon: React.ElementType }> = {
  open: { label: "Open", color: "bg-[var(--info-dim)] text-[var(--info)]", icon: FolderOpen },
  in_progress: { label: "In Progress", color: "bg-[var(--medium-dim)] text-[var(--medium)]", icon: Clock },
  resolved: { label: "Resolved", color: "bg-[var(--low-dim)] text-[var(--low)]", icon: CheckCircle },
  false_positive: { label: "False Positive", color: "bg-[var(--raised)] text-[var(--ink-muted)] border border-[var(--line-dim)]", icon: Flag },
};

const summaryCounts = (list: Investigation[]) => ({
  open: list.filter((i) => i.status === "open").length,
  in_progress: list.filter((i) => i.status === "in_progress").length,
  resolved: list.filter((i) => i.status === "resolved").length,
  false_positive: list.filter((i) => i.status === "false_positive").length,
});

export default function InvestigationsPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [severityFilter, setSeverityFilter] = useState("all");

  const filtered = mockInvestigations.filter((inv) => {
    const matchSearch =
      inv.title.toLowerCase().includes(search.toLowerCase()) ||
      inv.id.toLowerCase().includes(search.toLowerCase()) ||
      inv.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
    const matchStatus = statusFilter === "all" || inv.status === statusFilter;
    const matchSeverity = severityFilter === "all" || inv.severity === severityFilter;
    return matchSearch && matchStatus && matchSeverity;
  });

  const counts = summaryCounts(mockInvestigations);

  const columns: InvestigationStatus[] = ["open", "in_progress", "resolved", "false_positive"];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <Badge variant="outline" className="border-line-dim bg-panel text-ink-muted">Workspace</Badge>
          <div>
            <h1 className="font-display text-2xl font-bold tracking-tight text-ink-bright">Investigations</h1>
            <p className="mt-1 max-w-3xl text-base text-ink-muted">
              Case-oriented board where analysts pin IoCs, track status, and build a structured timeline around an incident.
            </p>
          </div>
        </div>
        <Button className="gap-1.5 shrink-0">
          <Plus className="h-4 w-4" /> New Investigation
        </Button>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-4 gap-3">
        {columns.map((status) => {
          const cfg = statusConfig[status];
          const Icon = cfg.icon;
          return (
            <div key={status} className="rounded-xl border border-line-dim bg-panel p-4 shadow-[var(--shadow-card)]">
              <div className="flex items-center gap-2 mb-2">
                <Icon className="h-4 w-4 text-ink-muted" />
                <span className="text-xs text-ink-muted">{cfg.label}</span>
              </div>
              <div className="font-mono text-3xl font-bold text-ink-bright">{counts[status]}</div>
            </div>
          );
        })}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-muted" />
          <Input
            placeholder="Search by title, tag, ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 bg-panel border-line-dim"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-40 bg-panel border-line-dim">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="open">Open</SelectItem>
            <SelectItem value="in_progress">In Progress</SelectItem>
            <SelectItem value="resolved">Resolved</SelectItem>
            <SelectItem value="false_positive">False Positive</SelectItem>
          </SelectContent>
        </Select>
        <Select value={severityFilter} onValueChange={setSeverityFilter}>
          <SelectTrigger className="w-36 bg-panel border-line-dim">
            <SelectValue placeholder="Severity" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Severity</SelectItem>
            <SelectItem value="critical">Critical</SelectItem>
            <SelectItem value="high">High</SelectItem>
            <SelectItem value="medium">Medium</SelectItem>
            <SelectItem value="low">Low</SelectItem>
          </SelectContent>
        </Select>
        <div className="ml-auto text-xs text-ink-muted tabular-nums">
          {filtered.length} investigations
        </div>
      </div>

      {/* Investigation cards */}
      <div className="space-y-3">
        {filtered.map((inv) => {
          const cfg = statusConfig[inv.status];
          const StatusIcon = cfg.icon;
          return (
            <div
              key={inv.id}
              className="group flex items-start gap-4 rounded-xl border border-line-dim bg-panel p-5 shadow-[var(--shadow-card)] transition-colors hover:border-line-mid cursor-pointer"
            >
              {/* Left: severity indicator */}
              <div
                className="mt-1 h-10 w-1 shrink-0 rounded-full"
                style={{
                  backgroundColor:
                    inv.severity === "critical" ? "var(--critical)" :
                    inv.severity === "high" ? "var(--high)" :
                    inv.severity === "medium" ? "var(--medium)" : "var(--low)",
                }}
              />

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono text-xs text-ink-ghost">{inv.id}</span>
                    <BadgeSeverity severity={inv.severity} />
                    <span className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-xs font-medium ${cfg.color}`}>
                      <StatusIcon className="h-3 w-3" />
                      {cfg.label}
                    </span>
                  </div>
                  <ChevronRight className="h-4 w-4 text-ink-ghost group-hover:text-ink-muted shrink-0 transition-colors" />
                </div>

                <h3 className="mt-2 text-sm font-semibold text-ink-bright leading-snug">{inv.title}</h3>

                <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-ink-muted">
                  <div className="flex items-center gap-1">
                    <Shield className="h-3 w-3" />
                    <span>{inv.pinnedIocs} IoCs</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <BookOpen className="h-3 w-3" />
                    <span>{inv.notes} notes</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <User className="h-3 w-3" />
                    <span>{inv.assignee}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    <span>Created {inv.createdAt}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    <span>Updated {inv.updatedAt}</span>
                  </div>
                </div>

                <div className="mt-3 flex items-center gap-1.5 flex-wrap">
                  <Tag className="h-3 w-3 text-ink-ghost" />
                  {inv.tags.map((tag) => (
                    <span key={tag} className="rounded border border-line-dim bg-raised px-1.5 py-0.5 font-mono text-xs text-ink-dim">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}

        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <Layers className="h-8 w-8 text-ink-ghost mb-3" />
            <p className="text-sm text-ink-muted">No investigations match your filters</p>
            <Button variant="ghost" size="sm" className="mt-2" onClick={() => { setSearch(""); setStatusFilter("all"); setSeverityFilter("all"); }}>
              Clear filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

function BadgeSeverity({ severity }: { severity: string }) {
  const variants: Record<string, string> = {
    critical: "bg-[var(--critical-dim)] text-[var(--critical)]",
    high: "bg-[var(--high-dim)] text-[var(--high)]",
    medium: "bg-[var(--medium-dim)] text-[var(--medium)]",
    low: "bg-[var(--low-dim)] text-[var(--low)]",
  };
  return (
    <span className={`inline-flex items-center rounded px-2 py-0.5 text-xs font-medium capitalize ${variants[severity] ?? ""}`}>
      {severity}
    </span>
  );
}
