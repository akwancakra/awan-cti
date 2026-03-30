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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Download,
  FileJson,
  FileText,
  Clock,
  Play,
  Settings2,
  CalendarDays,
  CheckCircle2,
  XCircle,
  Database
} from "lucide-react";

interface ExportJob {
  id: string;
  name: string;
  format: "CSV" | "JSON" | "STIX";
  status: "completed" | "failed" | "running";
  records: number;
  size: string;
  startedAt: string;
  completedAt: string | null;
  triggeredBy: string;
}

const mockJobs: ExportJob[] = [
  { id: "exp-1", name: "High Severity IoCs (Last 30d)", format: "CSV", status: "completed", records: 2843, size: "1.2 MB", startedAt: "Today 08:00", completedAt: "Today 08:02", triggeredBy: "Scheduler" },
  { id: "exp-2", name: "Full Database Dump", format: "JSON", status: "running", records: 0, size: "--", startedAt: "Today 10:15", completedAt: null, triggeredBy: "Ahmad R." },
  { id: "exp-3", name: "Campaign: SolarWinds (All Artifacts)", format: "STIX", status: "completed", records: 154, size: "850 KB", startedAt: "Yesterday 14:30", completedAt: "Yesterday 14:31", triggeredBy: "Jane D." },
  { id: "exp-4", name: "Ransomware Hashes Q1", format: "CSV", status: "failed", records: 0, size: "0 B", startedAt: "Yesterday 21:00", completedAt: "Yesterday 21:05", triggeredBy: "Scheduler" },
];

const formatIcons = {
  CSV: FileText,
  JSON: FileJson,
  STIX: Database
};

export default function ExportsPage() {
  const [jobs, setJobs] = useState(mockJobs);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <Badge variant="outline" className="border-line-dim bg-panel text-ink-muted">Administration</Badge>
          <div>
            <h1 className="font-display text-2xl font-bold tracking-tight text-ink-bright">Data Exports</h1>
            <p className="mt-1 max-w-3xl text-base text-ink-muted">
              Manage data export jobs, download archives, and configure recurring export schedules.
            </p>
          </div>
        </div>
        <div className="flex gap-2 shrink-0">
          <Button variant="outline" className="gap-2 border-line-dim">
            <Settings2 className="h-4 w-4" /> Manage Schedules
          </Button>
          <Button className="gap-2">
            <Play className="h-4 w-4" /> New Export Job
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-4">
          <Card>
            <CardHeader className="pb-3 border-b border-line-dim">
              <CardTitle>Recent Export Jobs</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader className="bg-raised">
                  <TableRow className="border-line-dim">
                    <TableHead>Export Name</TableHead>
                    <TableHead>Format</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Records</TableHead>
                    <TableHead>Timing</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {jobs.map(job => {
                    const FormatIcon = formatIcons[job.format];
                    return (
                      <TableRow key={job.id} className="border-line-dim hover:bg-raised/50">
                        <TableCell className="font-medium text-ink-bright">
                          {job.name}
                          <div className="text-xs text-ink-ghost mt-1 font-normal">Initiated by {job.triggeredBy}</div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1.5 rounded border border-line-dim bg-raised px-2 py-1 w-fit">
                            <FormatIcon className="h-3.5 w-3.5 text-token" />
                            <span className="text-xs font-mono">{job.format}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          {job.status === "completed" && <Badge variant="outline" className="text-low border-low/30 bg-low-dim gap-1"><CheckCircle2 className="h-3 w-3" /> Done</Badge>}
                          {job.status === "failed" && <Badge variant="outline" className="text-critical border-critical/30 bg-critical-dim gap-1"><XCircle className="h-3 w-3" /> Failed</Badge>}
                          {job.status === "running" && <Badge variant="outline" className="text-info border-info/30 bg-info-dim gap-1"><Clock className="h-3 w-3 animate-pulse" /> Running</Badge>}
                        </TableCell>
                        <TableCell>
                          <span className="font-mono text-ink-dim">{job.status === 'running' ? '--' : job.records.toLocaleString()}</span>
                          <div className="text-xs text-ink-ghost mt-0.5">{job.size}</div>
                        </TableCell>
                        <TableCell className="text-xs text-ink-muted">
                          <div><span className="text-ink-ghost">Started:</span> {job.startedAt}</div>
                          {job.completedAt && <div><span className="text-ink-ghost">Ended:</span> {job.completedAt}</div>}
                        </TableCell>
                        <TableCell className="text-right">
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            disabled={job.status !== "completed"}
                            className="text-token hover:text-token hover:bg-token-dim"
                          >
                            <Download className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          <Card>
            <CardHeader className="pb-2 text-sm font-semibold uppercase tracking-wider text-ink-muted">
              Scheduled Exports
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-3 rounded-lg border border-line-dim bg-raised">
                <div className="flex items-center justify-between mb-2">
                  <div className="font-medium text-sm text-ink-bright">Daily Critical Indicators</div>
                  <Badge variant="outline" className="bg-panel px-1.5 py-0">STIX</Badge>
                </div>
                <div className="text-xs text-ink-muted flex items-center gap-2">
                  <CalendarDays className="h-3.5 w-3.5" /> Runs daily at 00:00 UTC
                </div>
              </div>
              <div className="p-3 rounded-lg border border-line-dim bg-raised">
                <div className="flex items-center justify-between mb-2">
                  <div className="font-medium text-sm text-ink-bright">Weekly Dataset Backup</div>
                  <Badge variant="outline" className="bg-panel px-1.5 py-0">JSON</Badge>
                </div>
                <div className="text-xs text-ink-muted flex items-center gap-2">
                  <CalendarDays className="h-3.5 w-3.5" /> Runs Sundays at 02:00 UTC
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
