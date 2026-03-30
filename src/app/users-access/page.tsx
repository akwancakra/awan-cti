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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Key,
  LogOut,
  Mail,
  Plus,
  Search,
  Settings,
  ShieldAlert,
  ShieldCheck,
  User,
  Users
} from "lucide-react";

interface AppUser {
  id: string;
  name: string;
  email: string;
  role: "admin" | "analyst" | "viewer";
  status: "active" | "invited" | "suspended";
  lastLogin: string;
}

const mockUsers: AppUser[] = [
  { id: "u1", name: "Ahmad R.", email: "ahmad.r@awan-cti.local", role: "admin", status: "active", lastLogin: "3 mins ago" },
  { id: "u2", name: "Jane D.", email: "jane.d@awan-cti.local", role: "analyst", status: "active", lastLogin: "1 hr ago" },
  { id: "u3", name: "Budi S.", email: "budi.s@awan-cti.local", role: "analyst", status: "active", lastLogin: "2 days ago" },
  { id: "u4", name: "SOC Team", email: "soc@awan-cti.local", role: "viewer", status: "active", lastLogin: "15 mins ago" },
  { id: "u5", name: "External Auditor", email: "auditor@external.com", role: "viewer", status: "invited", lastLogin: "--" },
  { id: "u6", name: "Old Service Acct", email: "svc-old@awan-cti.local", role: "analyst", status: "suspended", lastLogin: "3 mos ago" },
];

const roleConfig = {
  admin: { label: "Admin", icon: ShieldAlert, color: "text-[var(--critical)]" },
  analyst: { label: "Analyst", icon: ShieldCheck, color: "text-[var(--token)]" },
  viewer: { label: "Read-Only", icon: User, color: "text-[var(--info)]" },
};

const statusConfig = {
  active: "bg-[var(--low-dim)] text-[var(--low)] border-[var(--low)]/30",
  invited: "bg-[var(--medium-dim)] text-[var(--medium)] border-[var(--medium)]/30",
  suspended: "bg-[var(--ink-dim)] text-[var(--ink-ghost)] border-[var(--ink-muted)]/30",
};

export default function UsersAccessPage() {
  const [search, setSearch] = useState("");

  const filtered = mockUsers.filter(u => 
    u.name.toLowerCase().includes(search.toLowerCase()) || 
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <Badge variant="outline" className="border-line-dim bg-panel text-ink-muted">Administration</Badge>
          <div>
            <h1 className="font-display text-2xl font-bold tracking-tight text-ink-bright">Users & Access</h1>
            <p className="mt-1 max-w-3xl text-base text-ink-muted">
              Manage platform authentication, role-based access control, and API service accounts.
            </p>
          </div>
        </div>
        <div className="flex gap-2 shrink-0">
          <Button variant="outline" className="gap-2 border-line-dim bg-panel">
            <Key className="h-4 w-4 text-token" /> Manage API Keys
          </Button>
          <Button className="gap-2">
            <Plus className="h-4 w-4" /> Invite User
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-6">
         <Card className="bg-panel border-line-dim shadow-sm col-span-1">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 bg-raised text-ink-muted border border-line-dim rounded-lg"><Users className="h-6 w-6" /></div>
            <div>
              <p className="text-sm text-ink-muted">Total Users</p>
              <h3 className="text-2xl font-mono font-bold text-ink-bright mt-0.5">{mockUsers.length}</h3>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="pb-3 border-b border-line-dim flex flex-row items-center justify-between">
          <div>
            <CardTitle>User Directory</CardTitle>
            <CardDescription className="mt-1">Active staff and invited members</CardDescription>
          </div>
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-muted" />
            <Input 
              placeholder="Search by name or email..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 bg-raised border-line-dim text-sm" 
            />
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-raised">
              <TableRow className="border-line-dim">
                <TableHead>User</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Last Login</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map(user => {
                const RoleIcon = roleConfig[user.role].icon;
                return (
                  <TableRow key={user.id} className="border-line-dim hover:bg-raised/50 group">
                    <TableCell>
                      <div className="font-medium text-ink-bright">{user.name}</div>
                      <div className="text-xs text-ink-muted mt-0.5 flex items-center gap-1.5"><Mail className="h-3 w-3" />{user.email}</div>
                    </TableCell>
                    <TableCell>
                      <div className={`flex items-center gap-1.5 text-sm ${roleConfig[user.role].color}`}>
                        <RoleIcon className="h-4 w-4" /> {roleConfig[user.role].label}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={`font-mono text-xs capitalize ${statusConfig[user.status]}`}>
                        {user.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm text-ink-muted font-mono">
                      {user.lastLogin}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                         <Button variant="ghost" size="icon" className="h-8 w-8 text-ink-muted hover:text-ink-bright" title="Edit Permissions">
                            <Settings className="h-4 w-4" />
                         </Button>
                         <Button variant="ghost" size="icon" className="h-8 w-8 text-ink-muted hover:text-critical" title="Revoke Access">
                            <LogOut className="h-4 w-4" />
                         </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                )
              })}
              {filtered.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8 text-ink-muted">No users found matching "{search}"</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
