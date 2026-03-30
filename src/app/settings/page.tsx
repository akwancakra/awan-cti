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
import { Label } from "@/components/ui/label";
import {
  Building2,
  Database,
  Globe,
  Key,
  Lock,
  Mail,
  Palette,
  Save,
  Settings2,
  ShieldCheck,
  ToggleLeft,
  ToggleRight
} from "lucide-react";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("general");
  const [darkMode, setDarkMode] = useState(true);
  const [mfa, setMfa] = useState(true);

  return (
    <div className="space-y-6 max-w-5xl">
       {/* Header */}
       <div className="flex items-start justify-between gap-4 border-b border-line-dim pb-4">
        <div className="space-y-1">
          <Badge variant="outline" className="border-line-dim bg-panel text-ink-muted">Administration</Badge>
          <div>
            <h1 className="font-display text-2xl font-bold tracking-tight text-ink-bright">Settings</h1>
            <p className="mt-1 max-w-3xl text-base text-ink-muted">
              Configure global platform parameters, retention policies, and UI preferences.
            </p>
          </div>
        </div>
        <Button className="gap-2 shrink-0">
          <Save className="h-4 w-4" /> Save Changes
        </Button>
      </div>

      <div className="flex gap-8">
        {/* Sidebar Nav */}
        <div className="w-56 shrink-0 space-y-1">
          {[
            { id: "general", label: "General", icon: Settings2 },
            { id: "appearance", label: "Appearance", icon: Palette },
            { id: "security", label: "Security", icon: Lock },
            { id: "retention", label: "Data Retention", icon: Database },
            { id: "integrations", label: "Integrations", icon: Globe },
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                  isActive ? "bg-token-dim text-token font-semibold" : "text-ink-muted hover:bg-raised hover:text-ink-bright"
                }`}
              >
                <Icon className="h-4 w-4" /> {tab.label}
              </button>
            )
          })}
        </div>

        {/* Content Area */}
        <div className="flex-1 space-y-6">
          {activeTab === "general" && (
            <Card className="bg-panel border-line-dim shadow-sm">
              <CardHeader>
                <CardTitle>Organization Setup</CardTitle>
                <CardDescription>Primary details for reports and platform branding.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-2">
                  <Label htmlFor="org-name" className="text-ink-muted">Organization Name</Label>
                  <Input id="org-name" defaultValue="Awan CTI Analyst Group" className="bg-raised border-line-dim" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="contact-email" className="text-ink-muted">Primary Admin Email</Label>
                  <Input id="contact-email" type="email" defaultValue="admin@awan-cti.local" className="bg-raised border-line-dim" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="timezone" className="text-ink-muted">System Timezone</Label>
                  <Select defaultValue="UTC">
                    <SelectTrigger className="bg-raised border-line-dim">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="UTC">UTC (Coordinated Universal Time)</SelectItem>
                      <SelectItem value="EST">EST (Eastern Standard Time)</SelectItem>
                      <SelectItem value="PST">PST (Pacific Standard Time)</SelectItem>
                      <SelectItem value="WIB">WIB (Western Indonesia Time)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === "appearance" && (
            <Card className="bg-panel border-line-dim shadow-sm">
              <CardHeader>
                <CardTitle>Interface Preferences</CardTitle>
                <CardDescription>Customise the look and feel of your CTI environment.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                 <div className="flex items-center justify-between">
                   <div className="space-y-0.5">
                     <div className="font-semibold text-sm text-ink-bright">Dark Mode Enforcement</div>
                     <div className="text-xs text-ink-muted">Force complete dark mode across the entire team to reduce eye strain.</div>
                   </div>
                   <button onClick={() => setDarkMode(!darkMode)}>
                      {darkMode ? <ToggleRight className="h-8 w-8 text-token" /> : <ToggleLeft className="h-8 w-8 text-ink-muted" />}
                   </button>
                 </div>
                 
                 <div className="grid gap-2">
                  <Label className="text-ink-muted">Data Density</Label>
                  <Select defaultValue="comfortable">
                    <SelectTrigger className="bg-raised border-line-dim">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="comfortable">Comfortable (Recommended for displays)</SelectItem>
                      <SelectItem value="compact">Compact (Show more data per page)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === "security" && (
            <Card className="bg-panel border-line-dim shadow-sm">
              <CardHeader>
                 <CardTitle className="flex items-center gap-2"><ShieldCheck className="h-5 w-5 text-low" /> Access Security</CardTitle>
                 <CardDescription>Configure base security posture for analyst access.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                 <div className="flex items-center justify-between p-4 border border-line-dim rounded-lg bg-raised">
                   <div className="space-y-1">
                     <div className="font-semibold text-sm text-ink-bright">Force MFA Enrollment</div>
                     <div className="text-xs text-ink-muted">Require all non-service accounts to register TOTP devices.</div>
                   </div>
                   <button onClick={() => setMfa(!mfa)}>
                      {mfa ? <ToggleRight className="h-8 w-8 text-token" /> : <ToggleLeft className="h-8 w-8 text-ink-muted" />}
                   </button>
                 </div>
                 <div className="grid gap-2">
                  <Label className="text-ink-muted">Session Timeout</Label>
                  <Select defaultValue="12h">
                    <SelectTrigger className="bg-raised border-line-dim">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1h">1 Hour</SelectItem>
                      <SelectItem value="4h">4 Hours</SelectItem>
                      <SelectItem value="12h">12 Hours</SelectItem>
                      <SelectItem value="24h">24 Hours</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
