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
  Database,
  Search,
  Server,
  Trash2,
  RefreshCw,
  Clock,
  Activity,
  Zap,
  HardDrive
} from "lucide-react";

interface CacheStore {
  id: string;
  name: string;
  type: string;
  size: string;
  items: number;
  hitRate: number;
  ttl: string;
  status: "healthy" | "warning" | "critical";
}

const mockStores: CacheStore[] = [
  { id: "c1", name: "IoC Enrichment Cache", type: "Redis", size: "1.4 GB", items: 254930, hitRate: 84.5, ttl: "24 hours", status: "healthy" },
  { id: "c2", name: "Graph Relationships", type: "Memcached", size: "850 MB", items: 12054, hitRate: 92.1, ttl: "7 days", status: "healthy" },
  { id: "c3", name: "Feed Parsing Buffer", type: "Redis", size: "4.2 GB", items: 8500, hitRate: 45.3, ttl: "1 hour", status: "warning" },
  { id: "c4", name: "Session Store", type: "KeyDB", size: "12 MB", items: 84, hitRate: 99.9, ttl: "30 days", status: "healthy" },
];

const statusColors = {
  healthy: "text-[var(--low)] bg-[var(--low-dim)] border-[var(--low)]/30",
  warning: "text-[var(--medium)] bg-[var(--medium-dim)] border-[var(--medium)]/30",
  critical: "text-[var(--critical)] bg-[var(--critical-dim)] border-[var(--critical)]/30",
};

export default function CacheManagementPage() {
  const [stores, setStores] = useState(mockStores);
  const [clearing, setClearing] = useState<string | null>(null);

  const clearCache = (id: string) => {
    setClearing(id);
    setTimeout(() => {
      setStores(prev => prev.map(s => s.id === id ? { ...s, items: 0, size: "0 B", hitRate: 0 } : s));
      setClearing(null);
    }, 1500);
  };

  const clearAll = () => {
    setClearing("all");
    setTimeout(() => {
      setStores(prev => prev.map(s => ({ ...s, items: 0, size: "0 B", hitRate: 0 })));
      setClearing(null);
    }, 2500);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <Badge variant="outline" className="border-line-dim bg-panel text-ink-muted">Administration</Badge>
          <div>
            <h1 className="font-display text-2xl font-bold tracking-tight text-ink-bright">Cache Management</h1>
            <p className="mt-1 max-w-3xl text-base text-ink-muted">
              Monitor and manage in-memory datastores used for enrichment caching and performance acceleration.
            </p>
          </div>
        </div>
        <Button variant="destructive" className="gap-2 bg-critical text-white hover:bg-critical/90" onClick={clearAll} disabled={clearing === "all"}>
          <Trash2 className="h-4 w-4" /> 
          {clearing === "all" ? "Evicting All..." : "Purge All Caches"}
        </Button>
      </div>

      {/* Global Metrics */}
      <div className="grid grid-cols-4 gap-4">
        <Card className="bg-panel border-line-dim shadow-sm">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 bg-token-dim text-token rounded-lg"><Database className="h-6 w-6" /></div>
            <div>
              <p className="text-sm text-ink-muted">Total Memory Used</p>
              <h3 className="text-2xl font-mono font-bold text-ink-bright mt-0.5">6.46 <span className="text-base font-sans text-ink-ghost font-normal">GB</span></h3>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-panel border-line-dim shadow-sm">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 bg-low-dim text-low rounded-lg"><Activity className="h-6 w-6" /></div>
            <div>
              <p className="text-sm text-ink-muted">Avg Hit Rate</p>
              <h3 className="text-2xl font-mono font-bold text-ink-bright mt-0.5">80.45 <span className="text-base font-sans text-ink-ghost font-normal">%</span></h3>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-panel border-line-dim shadow-sm">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 bg-info-dim text-info rounded-lg"><Zap className="h-6 w-6" /></div>
            <div>
              <p className="text-sm text-ink-muted">Commands / Sec</p>
              <h3 className="text-2xl font-mono font-bold text-ink-bright mt-0.5">14,392</h3>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-panel border-line-dim shadow-sm">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 bg-medium-dim text-medium rounded-lg"><HardDrive className="h-6 w-6" /></div>
            <div>
              <p className="text-sm text-ink-muted">Keys Evicted (24h)</p>
              <h3 className="text-2xl font-mono font-bold text-ink-bright mt-0.5">1.2M</h3>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Cache Stores List */}
      <div className="grid grid-cols-2 gap-4">
        {stores.map(store => (
          <Card key={store.id} className="border-line-dim bg-panel shadow-sm hover:border-line-mid transition-colors">
            <CardHeader className="flex flex-row items-start justify-between pb-2 border-b border-line-dim">
              <div>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Server className="h-5 w-5 text-token" /> {store.name}
                </CardTitle>
                <CardDescription className="flex items-center gap-2 mt-1.5">
                  <span className="font-mono text-xs bg-raised border border-line-dim px-2 py-0.5 rounded">{store.type}</span>
                  <Badge variant="outline" className={`font-medium ${statusColors[store.status]}`}>
                    {store.status}
                  </Badge>
                </CardDescription>
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                className="gap-2 border-line-dim text-critical hover:bg-critical-dim hover:text-critical"
                onClick={() => clearCache(store.id)}
                disabled={clearing === store.id || store.items === 0}
              >
                {clearing === store.id ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
                Evict
              </Button>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="grid grid-cols-2 gap-y-4 gap-x-6">
                <div>
                  <div className="text-xs text-ink-muted uppercase tracking-wider mb-1">Memory Usage</div>
                  <div className="font-mono text-lg font-semibold text-ink-bright">{store.size}</div>
                  <div className="w-full bg-raised h-1.5 rounded-full mt-2">
                    <div className="bg-token h-full rounded-full" style={{ width: store.id === 'c3' ? '85%' : '45%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="text-xs text-ink-muted uppercase tracking-wider mb-1">Hit Rate</div>
                  <div className="font-mono text-lg font-semibold text-ink-bright">{store.hitRate}%</div>
                  <div className="w-full bg-raised h-1.5 rounded-full mt-2">
                    <div className={`h-full rounded-full ${store.hitRate > 80 ? 'bg-low' : 'bg-medium'}`} style={{ width: `${store.hitRate}%` }}></div>
                  </div>
                </div>
                <div>
                  <div className="text-xs text-ink-muted flex items-center gap-1.5 mb-1"><Database className="h-3 w-3" /> Cached Items</div>
                  <div className="font-mono text-sm text-ink-bright">{store.items.toLocaleString()}</div>
                </div>
                <div>
                  <div className="text-xs text-ink-muted flex items-center gap-1.5 mb-1"><Clock className="h-3 w-3" /> Default TTL</div>
                  <div className="font-mono text-sm text-ink-bright">{store.ttl}</div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
