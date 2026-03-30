"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarRail,
  SidebarSeparator,
  SidebarProvider,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { getPageMeta, navSections } from "@/config/navigation";
import {
  Bell,
  ChevronDown,
  LogOut,
  PanelLeftIcon,
  Search,
  Settings,
  Shield,
  User,
} from "lucide-react";
import { Link, Outlet, useLocation } from "react-router-dom";

interface DashboardLayoutProps {
  children?: React.ReactNode;
}

const announcementItems = [
  {
    id: "feed-delay",
    title: "Feed sync delayed",
    summary: "AlienVault OTX has not refreshed in the last 62 minutes.",
    tone: "high",
    time: "5 min ago",
  },
  {
    id: "rule-trigger",
    title: "High score rule triggered",
    summary:
      "8 indicators crossed the score threshold for outbound notification.",
    tone: "critical",
    time: "18 min ago",
  },
  {
    id: "queue-recovered",
    title: "Enrichment queue stabilized",
    summary: "Retry backlog dropped back under the operational baseline.",
    tone: "info",
    time: "41 min ago",
  },
] as const;

function getSectionInitials(title: string) {
  const words = title.trim().split(/\s+/);
  if (words.length > 1) {
    return words
      .map((word) => word[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
  }

  return title.slice(0, 2).toUpperCase();
}

function AppSidebar() {
  const location = useLocation();
  const currentPath = location.pathname.replace(/^\//, "") || "overview";

  return (
    <Sidebar collapsible="icon" className="border-r border-line-dim bg-panel">
      <SidebarHeader className="p-4 group-data-[collapsible=icon]:p-2">
        <SidebarMenu>
          <SidebarMenuItem className="group-data-[collapsible=icon]:flex group-data-[collapsible=icon]:justify-center">
            <SidebarMenuButton
              asChild
              size="lg"
              tooltip="Awan CTI"
              className="gap-3 group-data-[collapsible=icon]:justify-center"
            >
              <Link to="/overview">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-token-dim">
                  <Shield className="h-4 w-4 text-token" />
                </div>
                <div className="min-w-0 group-data-[collapsible=icon]:hidden">
                  <div className="font-display text-sm font-bold text-ink-bright">
                    Awan CTI
                  </div>
                  <div className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted">
                    CTI Platform
                  </div>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarSeparator />

      <SidebarContent className="gap-1 px-2 py-2">
        {navSections.map((section) => {
          const sectionInitials = getSectionInitials(section.title);
          const menuItems = (
            <SidebarGroupContent>
              <SidebarMenu>
                {section.items.map((item) => {
                  const isActive = currentPath === item.path;
                  return (
                    <SidebarMenuItem key={item.path}>
                      <SidebarMenuButton
                        asChild
                        tooltip={item.title}
                        isActive={isActive}
                        className={
                          isActive
                            ? "bg-token-dim text-token shadow-[inset_0_0_0_1px_rgba(8,145,178,0.14)]"
                            : "text-ink-dim hover:bg-raised hover:text-ink-bright"
                        }
                      >
                        <Link to={`/${item.path}`}>
                          <item.icon className="h-4 w-4" />
                          <span>{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                      {item.badge ? (
                        <SidebarMenuBadge className="bg-token-dim font-mono text-xs text-token">
                          {item.badge}
                        </SidebarMenuBadge>
                      ) : null}
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          );

          if (section.items.length === 1) {
            return (
              <SidebarGroup key={section.key} className="p-0">
                <div className="hidden h-8 items-center justify-center px-2 font-mono text-xs uppercase tracking-[0.16em] text-ink-muted group-data-[collapsible=icon]:flex">
                  <span className="min-w-5 text-center">{sectionInitials}</span>
                </div>
                <SidebarGroupLabel className="px-3 font-mono text-xs uppercase tracking-[0.16em] text-ink-muted group-data-[collapsible=icon]:hidden">
                  <span>{section.title}</span>
                </SidebarGroupLabel>
                {menuItems}
              </SidebarGroup>
            );
          }

          return (
            <Collapsible
              key={section.key}
              defaultOpen={section.items.some((item) => item.path === currentPath)}
              className="group/collapsible"
            >
              <SidebarGroup className="p-0">
                <div className="hidden h-8 items-center justify-center px-2 font-mono text-xs uppercase tracking-[0.16em] text-ink-muted group-data-[collapsible=icon]:flex">
                  <span className="min-w-5 text-center">{sectionInitials}</span>
                </div>
                <SidebarGroupLabel asChild>
                  <CollapsibleTrigger className="flex w-full items-center px-3 font-mono text-xs uppercase tracking-[0.16em] text-ink-muted transition-colors hover:text-ink-bright group-data-[collapsible=icon]:hidden">
                    <span>{section.title}</span>
                    <ChevronDown className="ml-auto h-3.5 w-3.5 transition-transform group-data-[state=open]/collapsible:rotate-180" />
                  </CollapsibleTrigger>
                </SidebarGroupLabel>
                <CollapsibleContent>{menuItems}</CollapsibleContent>
              </SidebarGroup>
            </Collapsible>
          );
        })}
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  );
}

function Topbar() {
  const { toggleSidebar } = useSidebar();
  const location = useLocation();
  const currentPath = location.pathname.replace(/^\//, "") || "overview";
  const page = getPageMeta(currentPath);

  return (
    <header className="flex h-16 items-center gap-3 border-b border-line-dim bg-panel px-4">
      <Button
        variant="ghost"
        size="icon"
        className="h-9 w-9"
        onClick={toggleSidebar}
      >
        <PanelLeftIcon className="h-4 w-4" />
      </Button>

      <div className="min-w-0 flex-1">
        <div className="font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
          {page?.title ?? "ThreatLens"}
        </div>
        <div className="truncate text-sm text-ink-dim">
          {page?.description ??
            "Cyber threat intelligence operations workspace."}
        </div>
      </div>

      <div className="hidden flex-1 xl:block">
        <div className="relative ml-auto max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
          <Input
            placeholder={`Search inside ${page?.title ?? "workspace"}...`}
            className="h-9 bg-raised pl-9"
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="ghost" size="icon" className="relative h-9 w-9">
              <Bell className="h-4 w-4" />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-critical" />
            </Button>
          </PopoverTrigger>
          <PopoverContent
            side="bottom"
            align="end"
            sideOffset={10}
            className="w-96 border-line-dim bg-panel p-0 shadow-[var(--shadow-card)]"
          >
            <div className="border-b border-line-dim px-4 py-3">
              <div className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted">
                Announcements
              </div>
              <div className="mt-1 text-sm font-medium text-ink-bright">
                Operational events and analyst notifications
              </div>
            </div>
            <div className="divide-y divide-line-dim">
              {announcementItems.map((item) => (
                <div key={item.id} className="flex gap-3 px-4 py-3">
                  <div
                    className={`mt-1 h-2.5 w-2.5 shrink-0 rounded-full ${
                      item.tone === "critical"
                        ? "bg-critical"
                        : item.tone === "high"
                          ? "bg-high"
                          : "bg-info"
                    }`}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <div className="text-sm font-medium text-ink-bright">
                        {item.title}
                      </div>
                      <div className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
                        {item.time}
                      </div>
                    </div>
                    <p className="mt-1 text-sm leading-5 text-ink-dim">
                      {item.summary}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </PopoverContent>
        </Popover>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="h-10 w-10 rounded-full border border-line-dim bg-raised"
            >
              <Avatar className="h-9 w-9 border border-line-dim">
                <AvatarFallback className="bg-panel font-mono text-xs text-token">
                  AC
                </AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            side="bottom"
            align="end"
            sideOffset={10}
            className="w-56 border-line-dim bg-panel"
          >
            <DropdownMenuItem className="gap-2">
              <User className="h-4 w-4" />
              <span>Profile</span>
            </DropdownMenuItem>
            <DropdownMenuItem asChild className="gap-2">
              <Link to="/settings" className="w-full">
                <Settings className="h-4 w-4" />
                <span>Settings</span>
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator className="bg-line-dim" />
            <DropdownMenuItem className="gap-2 text-critical">
              <LogOut className="h-4 w-4" />
              <span>Log out</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <SidebarProvider defaultOpen>
      <AppSidebar />
      <SidebarInset className="overflow-hidden bg-void">
        <Topbar />
        <main className="flex-1 overflow-auto bg-void p-6">
          {children || <Outlet />}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}

export { AppSidebar, Topbar };
