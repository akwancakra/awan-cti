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
  AlertOctagon,
  ArrowRight,
  Database,
  ServerCrash,
  RefreshCcw,
  Zap,
  PlaySquare,
  PauseCircle,
  Clock
} from "lucide-react";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts";

// Mock streaming data generator
const generateData = (count: number) => {
  return Array.from({ length: count }).map((_, i) => ({
    time: i,
    ingest: Math.random() * 500 + 200,
    enrich: Math.random() * 200 + 50,
  }));
};

const queues = [
  { name: "Feed Ingestion (STIX)", status: "active", count: 1245, rate: "240/s", workers: 8, maxRetries: 3 },
  { name: "IoC Enrichment (VT/Abuse)", status: "active", count: 8320, rate: "45/s", workers: 12, maxRetries: 5 },
  { name: "Scoring Engine", status: "idle", count: 0, rate: "0/s", workers: 4, maxRetries: 2 },
  { name: "Graph Relationship Builder", status: "congested", count: 45030, rate: "12/s", workers: 2, maxRetries: 3 },
  { name: "Dead Letter Queue", status: "error", count: 342, rate: "--", workers: 0, maxRetries: 0 },
];

export default function QueueMonitorPage() {
  const [chartData, setChartData] = useState(generateData(30));
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setChartData(prev => {
        const newData = [...prev.slice(1)];
        newData.push({
          time: prev[prev.length - 1].time + 1,
          ingest: Math.random() * 500 + 200,
          enrich: Math.random() * 200 + 50,
        });
        return newData;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <Badge variant="outline" className="border-line-dim bg-panel text-ink-muted">Administration</Badge>
          <div>
            <h1 className="font-display text-2xl font-bold tracking-tight text-ink-bright">Queue Monitor</h1>
            <p className="mt-1 max-w-3xl text-base text-ink-muted">
              Live observability of background message brokers, worker pools, and task processing rates.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" onClick={() => setIsPlaying(!isPlaying)} className="bg-panel">
            {isPlaying ? <PauseCircle className="h-4 w-4" /> : <PlaySquare className="h-4 w-4" />}
          </Button>
          <Button className="gap-2">
            <RefreshCcw className="h-4 w-4" /> Restart Workers
          </Button>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-4 gap-4">
        <Card className="bg-panel border-line-dim shadow-sm">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 bg-token-dim text-token rounded-lg"><Activity className="h-6 w-6" /></div>
            <div>
              <p className="text-sm text-ink-muted">Global Processing Rate</p>
              <h3 className="text-2xl font-mono font-bold text-ink-bright mt-0.5">285 <span className="text-base font-sans text-ink-ghost font-normal">msg/s</span></h3>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-panel border-line-dim shadow-sm">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 bg-info-dim text-info rounded-lg"><Database className="h-6 w-6" /></div>
            <div>
              <p className="text-sm text-ink-muted">Pending Tasks</p>
              <h3 className="text-2xl font-mono font-bold text-ink-bright mt-0.5">54,595</h3>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-panel border-line-dim shadow-sm">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 bg-low-dim text-low rounded-lg"><Zap className="h-6 w-6" /></div>
            <div>
              <p className="text-sm text-ink-muted">Active Workers</p>
              <h3 className="text-2xl font-mono font-bold text-ink-bright mt-0.5">26 / 32</h3>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-panel border-critical/30 shadow-sm shadow-critical/5">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 bg-critical-dim text-critical rounded-lg"><AlertOctagon className="h-6 w-6" /></div>
            <div>
              <p className="text-sm text-ink-muted">Failed Tasks (24h)</p>
              <h3 className="text-2xl font-mono font-bold text-critical mt-0.5">342</h3>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Live Chart */}
      <Card>
        <CardHeader className="pb-2 flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-sm font-semibold text-ink-muted uppercase tracking-wider">Live Throughput (Tasks/sec)</CardTitle>
          </div>
          <div className="flex gap-4">
            <div className="flex items-center gap-2 text-xs"><div className="w-3 h-3 rounded-full bg-token"></div> Ingestion</div>
            <div className="flex items-center gap-2 text-xs"><div className="w-3 h-3 rounded-full bg-info"></div> Enrichment</div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorIngest" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--token)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="var(--token)" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorEnrich" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--info)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="var(--info)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--line-dim)" />
                <XAxis dataKey="time" hide />
                <YAxis tick={{ fill: "var(--ink-ghost)", fontSize: 11, fontFamily: "Geist Mono Variable" }} axisLine={false} tickLine={false} />
                <Area type="monotone" dataKey="ingest" stroke="var(--token)" strokeWidth={2} fillOpacity={1} fill="url(#colorIngest)" isAnimationActive={false} />
                <Area type="monotone" dataKey="enrich" stroke="var(--info)" strokeWidth={2} fillOpacity={1} fill="url(#colorEnrich)" isAnimationActive={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Pipeline Status */}
      <h2 className="text-lg font-bold text-ink-bright font-display">Pipeline Status</h2>
      <div className="grid gap-3">
        {queues.map(q => (
          <div key={q.name} className={`flex items-center justify-between p-4 rounded-xl border bg-panel shadow-sm transition-colors ${q.status === 'error' ? 'border-critical/40' : q.status === 'congested' ? 'border-medium/40' : 'border-line-dim'}`}>
            <div className="flex items-center gap-4 w-1/3">
              <div className={`h-8 w-1 rounded-full ${q.status === 'active' ? 'bg-low' : q.status === 'idle' ? 'bg-ink-muted' : q.status === 'congested' ? 'bg-medium' : 'bg-critical'}`}></div>
              <div>
                <h4 className="font-semibold text-ink-bright text-sm">{q.name}</h4>
                <p className="text-xs text-ink-muted capitalize mt-0.5">{q.status}</p>
              </div>
            </div>
            
            <div className="flex-1 grid grid-cols-4 gap-4 text-center">
              <div>
                <div className="text-[10px] text-ink-ghost uppercase mb-1">Queue Size</div>
                <div className="font-mono text-sm text-ink-bright">{q.count.toLocaleString()}</div>
              </div>
              <div>
                <div className="text-[10px] text-ink-ghost uppercase mb-1">Processing Rate</div>
                <div className="font-mono text-sm text-ink-bright">{q.rate}</div>
              </div>
              <div>
                <div className="text-[10px] text-ink-ghost uppercase mb-1">Workers</div>
                <div className="font-mono text-sm text-ink-bright">{q.workers}</div>
              </div>
              <div>
                <div className="text-[10px] text-ink-ghost uppercase mb-1">Retries</div>
                <div className="font-mono text-sm text-ink-bright">{q.maxRetries}</div>
              </div>
            </div>

            <div className="w-1/4 flex justify-end gap-2 shrink-0">
               {q.status === 'error' && (
                 <Button variant="outline" size="sm" className="text-critical border-critical/30 hover:bg-critical-dim">
                   Purge DLQ
                 </Button>
               )}
               <Button variant="ghost" size="sm" className="bg-raised">Manage</Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
