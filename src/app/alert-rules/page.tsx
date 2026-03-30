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
  AlertTriangle,
  Bell,
  Check,
  ChevronDown,
  ChevronUp,
  Circle,
  Mail,
  Plus,
  Shield,
  Trash2,
  Zap,
} from "lucide-react";

interface AlertRule {
  id: string;
  name: string;
  enabled: boolean;
  conditions: {
    field: string;
    operator: string;
    value: string;
  }[];
  severity: "critical" | "high" | "medium" | "low";
  channels: ("in_app" | "webhook" | "email")[];
  dedup: boolean;
  triggerCount: number;
  lastTriggered: string | null;
}

const mockRules: AlertRule[] = [
  {
    id: "rul-01",
    name: "Critical Score Threshold",
    enabled: true,
    conditions: [
      { field: "composite_score", operator: "≥", value: "90" },
      { field: "status", operator: "=", value: "active" },
    ],
    severity: "critical",
    channels: ["in_app", "webhook", "email"],
    dedup: true,
    triggerCount: 147,
    lastTriggered: "2 min ago",
  },
  {
    id: "rul-02",
    name: "Russian/CN IP Ingestion",
    enabled: true,
    conditions: [
      { field: "country", operator: "in", value: "RU, CN, KP, IR" },
      { field: "type", operator: "=", value: "ip" },
    ],
    severity: "high",
    channels: ["in_app", "webhook"],
    dedup: true,
    triggerCount: 89,
    lastTriggered: "15 min ago",
  },
  {
    id: "rul-03",
    name: "Ransomware Technique Detected",
    enabled: true,
    conditions: [
      { field: "technique", operator: "in", value: "T1486, T1489, T1490" },
    ],
    severity: "critical",
    channels: ["in_app", "email"],
    dedup: false,
    triggerCount: 23,
    lastTriggered: "3h ago",
  },
  {
    id: "rul-04",
    name: "Feed Parse Failure",
    enabled: true,
    conditions: [
      { field: "feed_status", operator: "=", value: "error" },
    ],
    severity: "medium",
    channels: ["in_app"],
    dedup: true,
    triggerCount: 5,
    lastTriggered: "3h ago",
  },
  {
    id: "rul-05",
    name: "Stale Cache Alert",
    enabled: false,
    conditions: [
      { field: "cache_age", operator: "≥", value: "24h" },
      { field: "enrichment_source", operator: "in", value: "VT, AbuseIPDB" },
    ],
    severity: "low",
    channels: ["in_app"],
    dedup: true,
    triggerCount: 0,
    lastTriggered: null,
  },
];

const channelConfig = {
  in_app: { label: "In-App", icon: Bell, color: "var(--info)" },
  webhook: { label: "Webhook", icon: Zap, color: "var(--medium)" },
  email: { label: "Email", icon: Mail, color: "var(--token)" },
};

const severityColorMap: Record<string, string> = {
  critical: "var(--critical)",
  high: "var(--high)",
  medium: "var(--medium)",
  low: "var(--low)",
};

export default function AlertRulesPage() {
  const [rules, setRules] = useState(mockRules);
  const [expandedRule, setExpandedRule] = useState<string | null>("rul-01");

  const toggleRule = (id: string) => {
    setRules((prev) => prev.map((r) => (r.id === id ? { ...r, enabled: !r.enabled } : r)));
  };

  const activeCount = rules.filter((r) => r.enabled).length;
  const totalTriggers = rules.reduce((acc, r) => acc + r.triggerCount, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <Badge variant="outline" className="border-line-dim bg-panel text-ink-muted">Operations</Badge>
          <div>
            <h1 className="font-display text-2xl font-bold tracking-tight text-ink-bright">Alert Rules</h1>
            <p className="mt-1 max-w-3xl text-base text-ink-muted">
              Rule builder for turning CTI conditions into actionable analyst notifications and downstream automation.
            </p>
          </div>
        </div>
        <Button className="gap-1.5 shrink-0">
          <Plus className="h-4 w-4" /> New Rule
        </Button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: "Active Rules", value: activeCount, color: "var(--low)" },
          { label: "Total Rules", value: rules.length, color: "var(--token)" },
          { label: "Total Triggers", value: totalTriggers, color: "var(--high)" },
          { label: "Disabled Rules", value: rules.length - activeCount, color: "var(--ink-muted)" },
        ].map(({ label, value, color }) => (
          <div key={label} className="rounded-xl border border-line-dim bg-panel p-4 shadow-[var(--shadow-card)]">
            <div className="text-xs text-ink-muted">{label}</div>
            <div className="mt-1 font-mono text-2xl font-bold" style={{ color }}>{value}</div>
          </div>
        ))}
      </div>

      {/* Rules list */}
      <div className="space-y-3">
        {rules.map((rule) => {
          const isExpanded = expandedRule === rule.id;
          return (
            <div
              key={rule.id}
              className="rounded-xl border border-line-dim bg-panel shadow-[var(--shadow-card)] transition-colors hover:border-line-mid"
            >
              {/* Rule header */}
              <div
                className="flex items-center gap-4 p-4 cursor-pointer"
                onClick={() => setExpandedRule(isExpanded ? null : rule.id)}
              >
                {/* Enable toggle dot */}
                <button
                  className="shrink-0"
                  onClick={(e) => { e.stopPropagation(); toggleRule(rule.id); }}
                >
                  <div
                    className="h-4 w-4 rounded-full border-2 transition-all duration-200"
                    style={{
                      borderColor: rule.enabled ? "var(--low)" : "var(--line-mid)",
                      backgroundColor: rule.enabled ? "var(--low)" : "transparent",
                    }}
                  >
                    {rule.enabled && <Check className="h-3 w-3 text-white m-auto block" />}
                  </div>
                </button>

                {/* Severity stripe */}
                <div
                  className="h-8 w-1 shrink-0 rounded-full"
                  style={{ backgroundColor: severityColorMap[rule.severity] }}
                />

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`text-sm font-semibold ${rule.enabled ? "text-ink-bright" : "text-ink-muted"}`}>
                      {rule.name}
                    </span>
                    <Badge variant={rule.severity}>{rule.severity}</Badge>
                    {!rule.enabled && (
                      <span className="rounded border border-line-dim bg-raised px-2 py-0.5 text-xs text-ink-ghost">Disabled</span>
                    )}
                  </div>
                  <div className="mt-1 flex items-center gap-3 text-xs text-ink-muted">
                    <span>{rule.conditions.length} condition{rule.conditions.length !== 1 ? "s" : ""}</span>
                    <span className="font-mono text-token">{rule.triggerCount} triggers</span>
                    {rule.lastTriggered && <span>Last: {rule.lastTriggered}</span>}
                    {rule.dedup && (
                      <span className="rounded bg-raised px-1.5 py-0.5 border border-line-dim">dedup on</span>
                    )}
                  </div>
                </div>

                {/* Channel badges */}
                <div className="flex items-center gap-1.5 shrink-0">
                  {rule.channels.map((ch) => {
                    const cfg = channelConfig[ch];
                    const ChannelIcon = cfg.icon;
                    return (
                      <div
                        key={ch}
                        title={cfg.label}
                        className="flex h-7 w-7 items-center justify-center rounded border border-line-dim bg-raised"
                      >
                        <ChannelIcon className="h-3.5 w-3.5" style={{ color: cfg.color }} />
                      </div>
                    );
                  })}
                </div>

                {isExpanded ? (
                  <ChevronUp className="h-4 w-4 text-ink-muted shrink-0" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-ink-muted shrink-0" />
                )}
              </div>

              {/* Expanded condition builder mockup */}
              {isExpanded && (
                <div className="border-t border-line-dim px-4 pb-4 pt-3">
                  <div className="text-xs font-medium text-ink-muted uppercase tracking-wider mb-3">Conditions (AND logic)</div>
                  <div className="space-y-2">
                    {rule.conditions.map((cond, i) => (
                      <div key={i} className="flex items-center gap-2">
                        {i > 0 && (
                          <span className="w-6 text-center text-xs font-mono text-ink-ghost">AND</span>
                        )}
                        {i === 0 && <span className="w-6 text-center text-xs font-mono text-ink-ghost">IF</span>}
                        <div className="flex flex-1 items-center gap-2 rounded border border-line-dim bg-raised px-3 py-2">
                          <span className="font-mono text-xs text-token">{cond.field}</span>
                          <span className="font-mono text-xs text-ink-muted">{cond.operator}</span>
                          <span className="font-mono text-xs text-ink-bright">{cond.value}</span>
                        </div>
                        <Button variant="ghost" size="sm" className="h-7 w-7 p-0 text-ink-ghost hover:text-critical">
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    ))}
                    <Button variant="outline" size="sm" className="gap-1.5 mt-1">
                      <Plus className="h-3.5 w-3.5" /> Add Condition
                    </Button>
                  </div>

                  <div className="mt-4 grid grid-cols-3 gap-4">
                    <div>
                      <div className="text-xs font-medium text-ink-muted uppercase tracking-wider mb-2">Severity Routing</div>
                      <Select defaultValue={rule.severity}>
                        <SelectTrigger className="bg-raised border-line-dim">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="critical">Critical</SelectItem>
                          <SelectItem value="high">High</SelectItem>
                          <SelectItem value="medium">Medium</SelectItem>
                          <SelectItem value="low">Low</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <div className="text-xs font-medium text-ink-muted uppercase tracking-wider mb-2">Delivery Channels</div>
                      <div className="flex gap-2">
                        {(["in_app", "webhook", "email"] as const).map((ch) => {
                          const cfg = channelConfig[ch];
                          const ChannelIcon = cfg.icon;
                          const isActive = rule.channels.includes(ch);
                          return (
                            <div
                              key={ch}
                              className={`flex items-center gap-1.5 rounded border px-2 py-1.5 text-xs cursor-pointer transition-colors ${isActive ? "border-token bg-token-dim text-token" : "border-line-dim bg-raised text-ink-muted"}`}
                            >
                              <ChannelIcon className="h-3 w-3" />
                              {cfg.label}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs font-medium text-ink-muted uppercase tracking-wider mb-2">De-duplication</div>
                      <div className="flex items-center gap-2 rounded border border-line-dim bg-raised px-3 py-2">
                        <div className={`h-3 w-3 rounded-full ${rule.dedup ? "bg-low" : "bg-[var(--line-mid)]"}`} />
                        <span className="text-xs text-ink-dim">{rule.dedup ? "Enabled (suppress duplicates)" : "Disabled"}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex justify-end gap-2">
                    <Button variant="ghost" size="sm" className="gap-1.5 text-critical hover:text-critical">
                      <Trash2 className="h-3.5 w-3.5" /> Delete Rule
                    </Button>
                    <Button size="sm" className="gap-1.5">
                      <Check className="h-3.5 w-3.5" /> Save Changes
                    </Button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
