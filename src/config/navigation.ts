import type { LucideIcon } from "lucide-react"
import {
  Activity,
  Bell,
  BookOpen,
  Boxes,
  Database,
  Download,
  FileText,
  GitBranch,
  HeartPulse,
  LayoutDashboard,
  Network,
  Radar,
  Search,
  Send,
  Settings,
  ShieldAlert,
  SquareKanban,
  Users,
  Workflow,
} from "lucide-react"

export interface NavItem {
  path: string      // URL path segment e.g. "ioc-explorer"
  title: string
  description: string
  icon: LucideIcon
  badge?: string
}

export interface NavSection {
  key: string
  title: string
  items: NavItem[]
}

export type PageKey = NavItem["path"]

export const navSections: NavSection[] = [
  {
    key: "overview",
    title: "Overview",
    items: [
      {
        path: "overview",
        title: "Overview",
        description: "Situational awareness and threat posture summary.",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    key: "intelligence",
    title: "Intelligence",
    items: [
      {
        path: "ioc-explorer",
        title: "IoC Explorer",
        description: "Search, filter, and triage indicators of compromise.",
        icon: Search,
      },
      {
        path: "attack-heatmap",
        title: "ATT&CK Heatmap",
        description: "Map detections against MITRE ATT&CK coverage.",
        icon: Radar,
      },
      {
        path: "graph-explorer",
        title: "Graph Explorer",
        description: "Analyze relationships between IoCs, feeds, and actors.",
        icon: GitBranch,
      },
    ],
  },
  {
    key: "ingestion",
    title: "Ingestion",
    items: [
      {
        path: "manual-submission",
        title: "Manual Submission",
        description: "Submit new IoCs for enrichment and analyst review.",
        icon: Send,
      },
      {
        path: "feed-management",
        title: "Feed Management",
        description: "Monitor automated feeds, intervals, and parser health.",
        icon: Database,
      },
      {
        path: "incoming-alerts",
        title: "Incoming Alerts",
        description: "Review webhook payloads and linked incoming alerts.",
        icon: ShieldAlert,
        badge: "Live",
      },
    ],
  },
  {
    key: "operations",
    title: "Operations",
    items: [
      {
        path: "live-monitor",
        title: "Live Monitor",
        description: "Track active intel activity, alert spikes, and feed flow.",
        icon: Activity,
      },
      {
        path: "alert-rules",
        title: "Alert Rules",
        description: "Define rule-based thresholds and escalation workflows.",
        icon: Bell,
      },
      {
        path: "notifications",
        title: "Notifications",
        description: "Configure in-app, webhook, and email notification channels.",
        icon: HeartPulse,
      },
      {
        path: "reports",
        title: "Reports",
        description: "Generate executive summaries and analyst-ready outputs.",
        icon: FileText,
      },
      {
        path: "exports",
        title: "Exports",
        description: "Prepare JSON, CSV, STIX, and blocklist outputs.",
        icon: Download,
      },
    ],
  },
  {
    key: "workspace",
    title: "Workspace",
    items: [
      {
        path: "investigations",
        title: "Investigations",
        description: "Organize active cases, timelines, and pinned IoCs.",
        icon: SquareKanban,
      },
      {
        path: "research-notes",
        title: "Research Notes",
        description: "Capture analyst findings and contextual threat research.",
        icon: BookOpen,
      },
    ],
  },
  {
    key: "administration",
    title: "Administration",
    items: [
      {
        path: "system-health",
        title: "System Health",
        description: "Track uptime, service health, and operational status.",
        icon: Workflow,
      },
      {
        path: "queue-monitor",
        title: "Queue Monitor",
        description: "Inspect enrichment queue depth, retries, and failures.",
        icon: Boxes,
      },
      {
        path: "cache-management",
        title: "Cache Management",
        description: "Review cache state and per-source refresh behavior.",
        icon: Network,
      },
      {
        path: "settings",
        title: "Settings",
        description: "Configure system-wide defaults and integrations.",
        icon: Settings,
      },
      {
        path: "users-access",
        title: "Users & Access",
        description: "Manage roles, API keys, and audit visibility.",
        icon: Users,
      },
    ],
  },
]

export const navItems = navSections.flatMap((section) => section.items)

export function getPageMeta(currentPath: string) {
  return navItems.find((item) => item.path === currentPath)
}
