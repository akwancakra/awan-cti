import { useIocStore } from "@/stores";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { StatCard } from "@/components/StatCard";
import { Shield, TrendingUp } from "lucide-react";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const alertTrendData = [
  { time: "00:00", alerts: 12 },
  { time: "04:00", alerts: 8 },
  { time: "08:00", alerts: 24 },
  { time: "12:00", alerts: 18 },
  { time: "16:00", alerts: 32 },
  { time: "20:00", alerts: 28 },
  { time: "Now", alerts: 15 },
];

const severityDistribution = [
  { name: "Critical", value: 35, fill: "var(--critical)" },
  { name: "High", value: 89, fill: "var(--high)" },
  { name: "Medium", value: 142, fill: "var(--medium)" },
  { name: "Low", value: 94, fill: "var(--low)" },
  { name: "Info", value: 67, fill: "var(--info)" },
];

const iocTypeDistribution = [
  { type: "IP", count: 342, fill: "var(--token)" },
  { type: "Domain", count: 218, fill: "var(--token)" },
  { type: "URL", count: 156, fill: "var(--token)" },
  { type: "Hash", count: 289, fill: "var(--token)" },
  { type: "Email", count: 47, fill: "var(--token)" },
];

const mockAlerts = [
  { id: "1", source: "NIDS-Webhook", severity: "critical" as const, ioc: { type: "ip", value: "185.220.101.47" }, time: "2 min ago" },
  { id: "2", source: "Abuse.ch Feed", severity: "high" as const, ioc: { type: "domain", value: "evil-cdn.net" }, time: "15 min ago" },
  { id: "3", source: "OTX Pulse", severity: "medium" as const, ioc: { type: "md5", value: "a1b2c3d4..." }, time: "1 hour ago" },
  { id: "4", source: "Shodan", severity: "low" as const, ioc: { type: "ip", value: "45.33.32.1" }, time: "3 hours ago" },
];

const mockFeedStatus = [
  { name: "Abuse.ch Feodo", status: "ok", lastPull: "5 min ago", iocCount: 1247 },
  { name: "Abuse.ch URLhaus", status: "ok", lastPull: "12 min ago", iocCount: 3891 },
  { name: "AlienVault OTX", status: "ok", lastPull: "1 hour ago", iocCount: 562 },
  { name: "MISP Feed", status: "error", lastPull: "3 hours ago", iocCount: 0 },
];

const severityVariants = ["critical", "high", "medium", "low", "info", "high"] as const;
type SeverityVariant = (typeof severityVariants)[number];
const mockLiveIocScores = [87, 73, 92, 65, 78, 81];

const chartConfig = {
  alerts: { label: "Alerts", color: "var(--chart-1)" },
  critical: { label: "Critical", color: "var(--chart-1)" },
  high: { label: "High", color: "var(--chart-2)" },
  medium: { label: "Medium", color: "var(--chart-3)" },
  low: { label: "Low", color: "var(--chart-5)" },
  info: { label: "Info", color: "var(--chart-4)" },
  ioc: { label: "IoCs", color: "var(--token)" },
} as const;

export default function OverviewPage() {
  const { iocs } = useIocStore();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-ink-bright">
            Threat Intelligence Overview
          </h1>
          <p className="mt-1 text-base text-muted-foreground">
            Real-time situational awareness of your threat landscape
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-critical opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-critical"></span>
          </span>
          <span className="font-mono text-sm text-muted-foreground">Live</span>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <StatCard label="Total IoCs" value={iocs.length > 0 ? iocs.length : "12,847"} accent="accent" delta="+127 today" deltaDirection="up" />
        <StatCard label="High Score (>80)" value={iocs.length > 0 ? iocs.filter((i) => i.compositeScore > 80).length : "342"} accent="critical" delta="+23 today" deltaDirection="up" />
        <StatCard label="IoCs Analyzed" value={iocs.length > 0 ? iocs.length : "8,291"} accent="info" delta="+89 today" deltaDirection="up" />
        <StatCard label="Stale IoCs" value={iocs.length > 0 ? iocs.filter((i) => i.status === "stale").length : "1,203"} accent="default" delta="-45 this week" deltaDirection="down" />
      </div>

      <div className="grid grid-cols-3 gap-4">
        <Card className="col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Alert Trend (24h)</CardTitle>
                <CardDescription>Alert frequency across all sources over the last 24 hours</CardDescription>
              </div>
              <Button variant="ghost" size="sm">View All</Button>
            </div>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[200px] w-full">
              <AreaChart data={alertTrendData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="time" tickLine={false} tickMargin={10} axisLine={false} tick={{ fill: "var(--ink-muted)", fontSize: 12, fontFamily: "Geist Mono" }} />
                <YAxis tickLine={false} tickMargin={10} axisLine={false} tick={{ fill: "var(--ink-muted)", fontSize: 12, fontFamily: "Geist Mono" }} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <ChartLegend content={<ChartLegendContent />} />
                <Area type="monotone" dataKey="alerts" fill="var(--chart-1)" fillOpacity={0.3} stroke="var(--chart-1)" strokeWidth={2} />
              </AreaChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Severity Distribution</CardTitle>
            <CardDescription>Breakdown of current threats by severity level</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[200px] w-full">
              <PieChart>
                <Pie data={severityDistribution} cx="50%" cy="50%" innerRadius={50} outerRadius={75} paddingAngle={2} dataKey="value">
                  {severityDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <ChartTooltip content={<ChartTooltipContent />} />
              </PieChart>
            </ChartContainer>
            <div className="flex flex-wrap justify-center gap-2 mt-2">
              {severityDistribution.map((item) => (
                <div key={item.name} className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.fill }} />
                  <span className="text-xs text-muted-foreground">{item.name}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <Card>
          <CardHeader>
            <CardTitle>Recent Alerts</CardTitle>
            <CardDescription>Latest alerts from your feeds</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Severity</TableHead>
                  <TableHead>IOC</TableHead>
                  <TableHead>Time</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockAlerts.map((alert) => (
                  <TableRow key={alert.id}>
                    <TableCell><Badge variant={alert.severity}>{alert.severity}</Badge></TableCell>
                    <TableCell className="font-mono text-sm text-token">{alert.ioc.value}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{alert.time}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Feed Status</CardTitle>
            <CardDescription>Operational health of external intelligence providers</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {mockFeedStatus.map((feed) => (
              <div key={feed.name} className="flex items-center justify-between rounded-lg bg-raised p-3">
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${feed.status === "ok" ? "bg-low" : "bg-critical"}`} />
                  <div>
                    <div className="text-sm font-medium text-ink-base">{feed.name}</div>
                    <div className="font-mono text-xs text-muted-foreground">{feed.iocCount.toLocaleString()} IoCs · {feed.lastPull}</div>
                  </div>
                </div>
                {feed.status === "error" && <Badge variant="destructive">Error</Badge>}
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>IoC by Type</CardTitle>
            <CardDescription>Indicators of Compromise categorized by type</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[180px] w-full">
              <BarChart data={iocTypeDistribution} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" tickLine={false} tickMargin={10} axisLine={false} />
                <YAxis type="category" dataKey="type" tickLine={false} tickMargin={10} axisLine={false} width={50} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="count" fill="var(--token)" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle>Live IoC Feed</CardTitle>
            <CardDescription>Real-time stream of incoming threat data</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 max-h-[280px] overflow-y-auto">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="flex items-center justify-between border-b border-line-subtle py-2 last:border-0">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-raised">
                    <Shield className="h-4 w-4 text-token" />
                  </div>
                  <div>
                    <div className="font-mono text-sm text-token">
                      {["185.220.101.47", "evil-cdn.net", "malware-hash.exe", "attacker@evil.com", "AS15169", "suspicious-url.com"][i % 6]}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {["Abuse.ch", "OTX Pulse", "URLhaus", "Manual", "Shodan", "MISP"][i % 6]} · {i + 1}m ago
                    </div>
                  </div>
                </div>
                <Badge variant={severityVariants[i % 6] as SeverityVariant}>{mockLiveIocScores[i % 6]}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>ATT&CK Techniques</CardTitle>
            <CardDescription>Identified adversary tactics based on MITRE ATT&CK framework</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { technique: "T1110", name: "Brute Force", count: 847, trend: "+12%" },
              { technique: "T1571", name: "Non-Standard Port", count: 523, trend: "+5%" },
              { technique: "T1486", name: "Data Encrypted", count: 312, trend: "+23%" },
              { technique: "T1583.001", name: "Acquire Infrastructure", count: 189, trend: "-3%" },
            ].map((item) => (
              <div key={item.technique} className="flex items-center justify-between rounded-lg bg-raised p-3">
                <div className="flex items-center gap-3">
                  <div className="rounded bg-token-dim px-2 py-1 font-mono text-sm text-token">{item.technique}</div>
                  <div className="text-sm text-ink-base">{item.name}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold text-ink-bright">{item.count}</div>
                  <div className="text-xs text-low flex items-center gap-1 justify-end">
                    <TrendingUp className="w-3 h-3" />{item.trend}
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
