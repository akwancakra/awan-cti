import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  AlertCircle,
  Bell,
  CheckCircle2,
  Clock,
  Info,
  ShieldAlert,
  Trash2,
  Check,
  Settings
} from "lucide-react";

interface Notification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  type: "alert" | "system" | "info" | "success";
  link?: string;
}

const mockNotifications: Notification[] = [
  {
    id: "notif-1",
    title: "Critical Alert: Ransomware Artifacts",
    message: "Rule 'Ransomware Technique Detected' triggered. 14 new IoCs match Conti ransomware profiles.",
    timestamp: "2 mins ago",
    read: false,
    type: "alert",
    link: "/investigations/INV-042"
  },
  {
    id: "notif-2",
    title: "System Update: Feed Sync Failed",
    message: "MISP Shared Feed synchronization failed due to authentication error. Retrying in 15 minutes.",
    timestamp: "1 hour ago",
    read: false,
    type: "system",
  },
  {
    id: "notif-3",
    title: "Weekly Report Generated",
    message: "Your 'Weekly Threat Summary' report is ready for download.",
    timestamp: "3 hours ago",
    read: true,
    type: "success",
    link: "/reports"
  },
  {
    id: "notif-4",
    title: "New User Provisioned",
    message: "Analyst 'Jane Doe' has been given access to the Intelligence workspace.",
    timestamp: "1 day ago",
    read: true,
    type: "info",
  },
  {
    id: "notif-5",
    title: "High Severity: Suspicious Logins",
    message: "Multiple login failures observed from anomalous IP ranges targeting critical infrastructure via API.",
    timestamp: "2 days ago",
    read: true,
    type: "alert",
  }
];

const typeStyles = {
  alert: { icon: ShieldAlert, color: "var(--critical)", bg: "var(--critical-dim)", border: "border-critical/30" },
  system: { icon: AlertCircle, color: "var(--high)", bg: "var(--high-dim)", border: "border-high/30" },
  info: { icon: Info, color: "var(--info)", bg: "var(--info-dim)", border: "border-info/30" },
  success: { icon: CheckCircle2, color: "var(--low)", bg: "var(--low-dim)", border: "border-low/30" },
};

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(mockNotifications);
  const [filter, setFilter] = useState<"all" | "unread">("all");

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const markRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const filtered = notifications.filter(n => filter === "all" || !n.read);

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-end justify-between gap-4 border-b border-line-dim pb-4">
        <div className="space-y-1">
          <h1 className="font-display text-2xl font-bold tracking-tight text-ink-bright flex items-center gap-2">
            <Bell className="h-6 w-6 text-token" /> Notifications
            {unreadCount > 0 && (
              <Badge variant="default" className="bg-token text-base px-2 py-0.5 ml-2 hover:bg-token">{unreadCount}</Badge>
            )}
          </h1>
          <p className="mt-1 text-base text-ink-muted">
            Alerts, system events, and background task updates.
          </p>
        </div>
        <div className="flex items-center gap-2 pb-1">
          <Button variant="outline" size="sm" className="gap-2" onClick={markAllRead} disabled={unreadCount === 0}>
            <Check className="h-4 w-4" /> Mark all as read
          </Button>
          <Button variant="ghost" size="icon" className="text-ink-muted">
            <Settings className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-2">
        <Button
          variant={filter === "all" ? "default" : "outline"}
          size="sm"
          className={filter === "all" ? "bg-panel text-ink-bright" : "bg-transparent text-ink-muted border-line-dim"}
          onClick={() => setFilter("all")}
        >
          All
        </Button>
        <Button
          variant={filter === "unread" ? "default" : "outline"}
          size="sm"
          className={filter === "unread" ? "bg-panel text-ink-bright" : "bg-transparent text-ink-muted border-line-dim"}
          onClick={() => setFilter("unread")}
        >
          Unread
        </Button>
      </div>

      {/* List */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="text-center py-12 text-ink-muted">
            <Bell className="h-8 w-8 mx-auto mb-3 text-ink-ghost" />
            <p>You're all caught up!</p>
          </div>
        ) : (
          filtered.map(notif => {
            const { icon: Icon, color, bg, border } = typeStyles[notif.type];
            return (
              <Card
                key={notif.id}
                className={`transition-all duration-200 border-l-[3px] ${notif.read ? "bg-base border-line-dim opacity-70" : `bg-panel ${border} shadow-sm`}`}
                style={{ borderLeftColor: notif.read ? "var(--line-mid)" : color }}
              >
                <CardContent className="p-4 flex items-start gap-4">
                  <div className="shrink-0 rounded-full p-2" style={{ backgroundColor: bg }}>
                    <Icon className="h-5 w-5" style={{ color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className={`text-sm font-semibold ${notif.read ? "text-ink-dim" : "text-ink-bright"}`}>
                        {notif.title}
                      </h3>
                      <div className="text-xs text-ink-ghost flex items-center gap-1 shrink-0">
                        <Clock className="h-3 w-3" /> {notif.timestamp}
                      </div>
                    </div>
                    <p className="mt-1 text-sm text-ink-muted leading-relaxed">
                      {notif.message}
                    </p>
                    {notif.link && (
                      <div className="mt-3">
                        <Button variant="link" size="sm" className="h-auto p-0 text-token">View Details &rarr;</Button>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-1 shrink-0 ml-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    {!notif.read && (
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-ink-muted" onClick={() => markRead(notif.id)} title="Mark as read">
                        <Check className="h-4 w-4" />
                      </Button>
                    )}
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-ink-muted hover:text-critical" onClick={() => deleteNotification(notif.id)} title="Delete">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
}
