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
import {
  Calendar,
  Clock,
  Download,
  Eye,
  FileText,
  BarChart2,
  Plus,
  RefreshCw,
  Shield,
} from "lucide-react";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts";

interface ReportTemplate {
  id: string;
  name: string;
  type: "weekly" | "monthly" | "incident" | "custom";
  description: string;
  lastGenerated: string | null;
  iocCount?: number;
}

interface GeneratedReport {
  id: string;
  title: string;
  generatedAt: string;
  period: string;
  iocCount: number;
  tlp: "WHITE" | "GREEN" | "AMBER" | "RED";
  format: "PDF" | "JSON" | "STIX";
  size: string;
}

const templates: ReportTemplate[] = [
  {
    id: "t1",
    name: "Weekly Threat Summary",
    type: "weekly",
    description: "Top IoCs, ATT&CK coverage, feed health, and critical alerts from the past 7 days.",
    lastGenerated: "3 days ago",
  },
  {
    id: "t2",
    name: "Monthly Intelligence Report",
    type: "monthly",
    description: "Comprehensive threat landscape analysis with trend charts and executive summary section.",
    lastGenerated: "12 days ago",
  },
  {
    id: "t3",
    name: "Incident Report",
    type: "incident",
    description: "Investigation-specific report with pinned IoCs, timeline, ATT&CK mappings, and recommendations.",
    lastGenerated: null,
  },
  {
    id: "t4",
    name: "Custom Date Range",
    type: "custom",
    description: "Select any date range, TLP level, and IoC type filters for on-demand reporting.",
    lastGenerated: "1 hour ago",
  },
];

const generatedReports: GeneratedReport[] = [
  { id: "r1", title: "Weekly Threat Summary — W13 2026", generatedAt: "3d ago", period: "Mar 16–22, 2026", iocCount: 1847, tlp: "GREEN", format: "PDF", size: "2.4 MB" },
  { id: "r2", title: "Monthly Intelligence Report — Feb 2026", generatedAt: "12d ago", period: "Feb 2026", iocCount: 8234, tlp: "AMBER", format: "PDF", size: "8.7 MB" },
  { id: "r3", title: "Custom Export — APAC Threats", generatedAt: "1h ago", period: "Mar 1–30, 2026", iocCount: 342, tlp: "WHITE", format: "JSON", size: "1.1 MB" },
  { id: "r4", title: "Incident Report — Feodo C2 Cluster", generatedAt: "5h ago", period: "Mar 28, 2026", iocCount: 14, tlp: "RED", format: "STIX", size: "128 KB" },
];

const weeklyTrendData = [
  { week: "W8", iocs: 1234 },
  { week: "W9", iocs: 1567 },
  { week: "W10", iocs: 1089 },
  { week: "W11", iocs: 1823 },
  { week: "W12", iocs: 2102 },
  { week: "W13", iocs: 1847 },
];

const typeColors: Record<string, string> = {
  weekly: "bg-[var(--info-dim)] text-[var(--info)]",
  monthly: "bg-[var(--token-dim)] text-[var(--token)]",
  incident: "bg-[var(--high-dim)] text-[var(--high)]",
  custom: "bg-[var(--low-dim)] text-[var(--low)]",
};

const tlpColors: Record<string, string> = {
  WHITE: "bg-[var(--raised)] text-[var(--ink-dim)] border border-[var(--line-dim)]",
  GREEN: "bg-[var(--low-dim)] text-[var(--low)]",
  AMBER: "bg-[var(--medium-dim)] text-[var(--medium)]",
  RED: "bg-[var(--critical-dim)] text-[var(--critical)]",
};

const chartConfig = {
  iocs: { label: "IoCs", color: "var(--token)" },
};

export default function ReportsPage() {
  const [generating, setGenerating] = useState<string | null>(null);
  const [tlpFilter, setTlpFilter] = useState("all");

  const triggerGenerate = (id: string) => {
    setGenerating(id);
    setTimeout(() => setGenerating(null), 2500);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <Badge variant="outline" className="border-line-dim bg-panel text-ink-muted">Operations</Badge>
          <div>
            <h1 className="font-display text-2xl font-bold tracking-tight text-ink-bright">Reports</h1>
            <p className="mt-1 max-w-3xl text-base text-ink-muted">
              Analyst and management reporting hub for AI-generated summaries, statistics, and curated periodic intelligence outputs.
            </p>
          </div>
        </div>
        <Button className="gap-1.5 shrink-0">
          <Plus className="h-4 w-4" /> Custom Report
        </Button>
      </div>

      {/* Weekly chart + stats row */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart2 className="h-4 w-4 text-token" />
              Weekly IoC Volume Trend
            </CardTitle>
            <CardDescription>Total IoCs processed per week for the last 6 weeks</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[160px] w-full">
              <BarChart data={weeklyTrendData} barSize={24}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--line-subtle)" />
                <XAxis dataKey="week" tickLine={false} axisLine={false} tick={{ fill: "var(--ink-muted)", fontSize: 12, fontFamily: "Geist Mono Variable" }} />
                <YAxis tickLine={false} axisLine={false} tick={{ fill: "var(--ink-muted)", fontSize: 12, fontFamily: "Geist Mono Variable" }} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="iocs" fill="var(--token)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <div className="space-y-3">
          {[
            { label: "Reports Generated", value: generatedReports.length, color: "var(--token)", icon: FileText },
            { label: "Total IoCs Reported", value: "10,437", color: "var(--info)", icon: Shield },
            { label: "Avg Report Size", value: "3.1 MB", color: "var(--low)", icon: Download },
          ].map(({ label, value, color, icon: Icon }) => (
            <div key={label} className="rounded-xl border border-line-dim bg-panel p-4 shadow-[var(--shadow-card)]">
              <div className="flex items-center justify-between">
                <div className="text-xs text-ink-muted">{label}</div>
                <Icon className="h-4 w-4" style={{ color }} />
              </div>
              <div className="mt-1 font-mono text-xl font-bold" style={{ color }}>{value}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Report templates */}
      <div>
        <h2 className="mb-3 text-sm font-semibold text-ink-bright">Report Templates</h2>
        <div className="grid grid-cols-2 gap-3">
          {templates.map((tmpl) => (
            <div key={tmpl.id} className="rounded-xl border border-line-dim bg-panel p-4 shadow-[var(--shadow-card)] hover:border-line-mid transition-colors">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-ink-bright">{tmpl.name}</span>
                    <span className={`rounded px-2 py-0.5 text-xs capitalize font-medium ${typeColors[tmpl.type]}`}>
                      {tmpl.type}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-ink-muted leading-relaxed">{tmpl.description}</p>
                  {tmpl.lastGenerated && (
                    <div className="mt-2 flex items-center gap-1 text-xs text-ink-ghost">
                      <Clock className="h-3 w-3" /> Last generated {tmpl.lastGenerated}
                    </div>
                  )}
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => triggerGenerate(tmpl.id)}
                  disabled={generating === tmpl.id}
                  className="shrink-0 gap-1.5"
                >
                  {generating === tmpl.id ? (
                    <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <FileText className="h-3.5 w-3.5" />
                  )}
                  {generating === tmpl.id ? "Generating…" : "Generate"}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Generated reports */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Generated Reports</CardTitle>
              <CardDescription>Recent outputs ready for download</CardDescription>
            </div>
            <Select value={tlpFilter} onValueChange={setTlpFilter}>
              <SelectTrigger className="w-32 bg-raised border-line-dim">
                <SelectValue placeholder="TLP Filter" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All TLP</SelectItem>
                <SelectItem value="WHITE">WHITE</SelectItem>
                <SelectItem value="GREEN">GREEN</SelectItem>
                <SelectItem value="AMBER">AMBER</SelectItem>
                <SelectItem value="RED">RED</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y divide-[var(--line-subtle)]">
            {generatedReports
              .filter((r) => tlpFilter === "all" || r.tlp === tlpFilter)
              .map((report) => (
                <div key={report.id} className="flex items-center gap-4 px-4 py-3 hover:bg-raised transition-colors">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded bg-raised">
                    <FileText className="h-4 w-4 text-token" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-ink-bright truncate">{report.title}</div>
                    <div className="flex items-center gap-3 mt-0.5 text-xs text-ink-muted">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" /> {report.period}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {report.generatedAt}
                      </span>
                      <span className="font-mono text-token">{report.iocCount.toLocaleString()} IoCs</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className={`inline-flex items-center rounded px-2 py-0.5 text-xs font-mono font-semibold ${tlpColors[report.tlp]}`}>
                      TLP:{report.tlp}
                    </span>
                    <span className="rounded border border-line-dim bg-raised px-2 py-0.5 text-xs font-mono text-ink-muted">
                      {report.format}
                    </span>
                    <span className="text-xs text-ink-ghost">{report.size}</span>
                    <Button variant="ghost" size="sm" className="gap-1.5 h-7">
                      <Eye className="h-3.5 w-3.5" />
                    </Button>
                    <Button variant="ghost" size="sm" className="gap-1.5 h-7">
                      <Download className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
              ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
