import { create } from 'zustand'

export interface IoC {
  id: string
  type: 'ip' | 'domain' | 'url' | 'md5' | 'sha256' | 'sha1' | 'email' | 'asn'
  value: string
  compositeScore: number
  confidence: number
  status: 'active' | 'stale' | 'expired' | 'false_positive' | 'whitelisted'
  tlp: 'WHITE' | 'GREEN' | 'AMBER' | 'RED'
  tags: string[]
  sources: string[]
  sourceCount: number
  firstSeen: string
  lastSeen: string
  enrichmentData?: {
    vtScore?: number
    abuseipdbScore?: number
    country?: string
  }
  mitreTechniques?: string[]
  relatedCves?: string[]
}

export interface Alert {
  id: string
  source: string
  alertType: string
  timestamp: string
  ioc: {
    type: string
    value: string
  }
  severity: 'critical' | 'high' | 'medium' | 'low' | 'info'
  context: string
  iocId?: string
}

interface IocState {
  iocs: IoC[]
  alerts: Alert[]
  selectedIoc: IoC | null
  isLoading: boolean
  error: string | null
  setIocs: (iocs: IoC[]) => void
  addIoc: (ioc: IoC) => void
  updateIoc: (id: string, updates: Partial<IoC>) => void
  setSelectedIoc: (ioc: IoC | null) => void
  setAlerts: (alerts: Alert[]) => void
  addAlert: (alert: Alert) => void
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
}

export const useIocStore = create<IocState>((set) => ({
  iocs: [],
  alerts: [],
  selectedIoc: null,
  isLoading: false,
  error: null,
  setIocs: (iocs) => set({ iocs }),
  addIoc: (ioc) => set((state) => ({ iocs: [ioc, ...state.iocs] })),
  updateIoc: (id, updates) =>
    set((state) => ({
      iocs: state.iocs.map((ioc) =>
        ioc.id === id ? { ...ioc, ...updates } : ioc
      ),
    })),
  setSelectedIoc: (ioc) => set({ selectedIoc: ioc }),
  setAlerts: (alerts) => set({ alerts }),
  addAlert: (alert) => set((state) => ({ alerts: [alert, ...state.alerts] })),
  setLoading: (loading) => set({ isLoading: loading }),
  setError: (error) => set({ error }),
}))

interface AppState {
  sidebarCollapsed: boolean
  activeView: string
  notifications: Array<{
    id: string
    title: string
    message: string
    read: boolean
    timestamp: string
  }>
  toggleSidebar: () => void
  setActiveView: (view: string) => void
  addNotification: (notification: Omit<AppState['notifications'][0], 'id' | 'timestamp'>) => void
  markNotificationRead: (id: string) => void
}

export const useAppStore = create<AppState>((set) => ({
  sidebarCollapsed: false,
  activeView: 'overview',
  notifications: [],
  toggleSidebar: () =>
    set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
  setActiveView: (view) => set({ activeView: view }),
  addNotification: (notification) =>
    set((state) => ({
      notifications: [
        {
          ...notification,
          id: crypto.randomUUID(),
          timestamp: new Date().toISOString(),
        },
        ...state.notifications,
      ],
    })),
  markNotificationRead: (id) =>
    set((state) => ({
      notifications: state.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      ),
    })),
}))