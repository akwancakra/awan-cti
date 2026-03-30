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
  Activity,
  CheckCircle2,
  Cpu,
  Database,
  HardDrive,
  Network,
  Server,
  XCircle,
  AlertTriangle,
  RotateCw,
  Clock,
  ExternalLink
} from "lucide-react";

interface ServiceHealth {
  id: string;
  name: string;
  type: string;
  status: "up" | "down" | "degraded";
  uptime: string;
  latency: number;
  lastChecked: string;
}

const services: ServiceHealth[] = [
  { id: "s1", name: "Frontend Application", type: "Next.js", status: "up", uptime: "99.9%", latency: 45, lastChecked: "10s ago" },
  { id: "s2", name: "Core API Gateway", type: "Go Microservice", status: "up", uptime: "99.95%", latency: 120, lastChecked: "1m ago" },
  { id: "s3", name: "Intelligence Database", type: "PostgreSQL", status: "up", uptime: "100%", latency: 15, lastChecked: "1m ago" },
  { id: "s4", name: "Graph Search Engine", type: "Elasticsearch", status: "degraded", uptime: "98.5%", latency: 850, lastChecked: "2m ago" },
  { id: "s5", name: "ML Classification Worker", type: "Python/Celery", status: "down", uptime: "92.1%", latency: 0, lastChecked: "5m ago" },
  { id: "s6", name: "Message Broker", type: "RabbitMQ", status: "up", uptime: "99.9%", latency: 5, lastChecked: "30s ago" },
];

const getStatusColor = (status: string) => {
  if (status === "up") return "text-low bg-low-dim border-low/30";
  if (status === "degraded") return "text-medium bg-medium-dim border-medium/30";
  return "text-critical bg-critical-dim border-critical/30";
};

const getStatusIcon = (status: string) => {
  if (status === "up") return CheckCircle2;
  if (status === "degraded") return AlertTriangle;
  return XCircle;
};

export default function SystemHealthPage() {
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <Badge variant="outline" className="border-line-dim bg-panel text-ink-muted">Administration</Badge>
          <div>
            <h1 className="font-display text-2xl font-bold tracking-tight text-ink-bright">System Health</h1>
            <p className="mt-1 max-w-3xl text-base text-ink-muted">
              Live monitoring of infrastructure, service availability, and resource utilization.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="gap-2 border-line-dim text-ink-bright bg-panel" onClick={handleRefresh} disabled={refreshing}>
            <RotateCw className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`} /> 
            {refreshing ? "Checking..." : "Refresh Status"}
          </Button>
        </div>
      </div>

      {/* Main Stats */}
      <div className="grid grid-cols-3 gap-6">
        <Card className="bg-panel border-line-dim shadow-sm">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-semibold text-ink-muted uppercase tracking-wider flex items-center gap-2">
              <Cpu className="h-4 w-4" /> Compute (CPU)
            </CardTitle>
            <span className="text-xl font-mono font-bold text-high">82%</span>
          </CardHeader>
          <CardContent>
            <div className="w-full bg-raised h-2 rounded-full overflow-hidden">
               <div className="h-full bg-high rounded-full" style={{ width: "82%" }}></div>
            </div>
            <p className="text-xs text-ink-ghost mt-2">16 cores active, load average: 14.5, 12.1, 9.8</p>
          </CardContent>
        </Card>
        
        <Card className="bg-panel border-line-dim shadow-sm">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-semibold text-ink-muted uppercase tracking-wider flex items-center gap-2">
              <Server className="h-4 w-4" /> Memory (RAM)
            </CardTitle>
            <span className="text-xl font-mono font-bold text-medium">64%</span>
          </CardHeader>
          <CardContent>
            <div className="w-full bg-raised h-2 rounded-full overflow-hidden">
               <div className="h-full bg-medium rounded-full" style={{ width: "64%" }}></div>
            </div>
            <p className="text-xs text-ink-ghost mt-2">41.2 GB / 64.0 GB used</p>
          </CardContent>
        </Card>

        <Card className="bg-panel border-line-dim shadow-sm">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-semibold text-ink-muted uppercase tracking-wider flex items-center gap-2">
              <HardDrive className="h-4 w-4" /> Storage
            </CardTitle>
            <span className="text-xl font-mono font-bold text-low">38%</span>
          </CardHeader>
          <CardContent>
            <div className="w-full bg-raised h-2 rounded-full overflow-hidden">
               <div className="h-full bg-low rounded-full" style={{ width: "38%" }}></div>
            </div>
            <p className="text-xs text-ink-ghost mt-2">1.9 TB / 5.0 TB used (SSD-NVMe)</p>
          </CardContent>
        </Card>
      </div>

      {/* Services List */}
      <h2 className="text-lg font-bold text-ink-bright font-display mt-8 mb-4">Core Services</h2>
      <div className="grid grid-cols-2 gap-4">
        {services.map(service => {
          const SIcon = getStatusIcon(service.status);
          const colorClass = getStatusColor(service.status);
          
          return (
            <Card key={service.id} className="border-line-dim bg-panel shadow-sm hover:border-line-mid transition-colors">
              <CardContent className="p-4 flex items-center gap-4">
                <div className={`p-3 rounded-lg ${colorClass}`}>
                  <SIcon className="h-6 w-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-ink-bright truncate">{service.name}</h3>
                    <Badge variant="outline" className={`font-mono text-[10px] px-1.5 py-0 capitalize ${colorClass}`}>
                      {service.status}
                    </Badge>
                  </div>
                  <p className="text-xs text-ink-muted mt-0.5">{service.type}</p>
                  
                  <div className="flex items-center gap-4 mt-3 text-xs text-ink-dim">
                    <div className="flex items-center gap-1.5">
                      <Activity className="h-3.5 w-3.5 text-ink-ghost" />
                      Uptime: <span className="font-mono text-ink-bright">{service.uptime}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Network className="h-3.5 w-3.5 text-ink-ghost" />
                      Latency: <span className="font-mono text-ink-bright">{service.latency}ms</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="mt-8 pt-6 border-t border-line-dim flex items-center justify-between text-sm text-ink-muted">
        <div className="flex items-center gap-2">
           <div className="h-2 w-2 rounded-full bg-low animate-pulse"></div>
           System checks passing (5/6). Last full diagnostic 14 minutes ago.
        </div>
        <Button variant="link" size="sm" className="gap-1.5 text-token">
          View Detailed Logs <ExternalLink className="h-3.5 w-3.5" />
        </Button>
      </div>
    </div>
  );
}
