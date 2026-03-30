# ThreatLens CTI Frontend

Frontend untuk platform Cyber Threat Intelligence (CTI) - ThreatLens. Dibangun dengan React + TypeScript + Vite, menggunakan design system berbasis dark theme dengan accent teal.

## Tech Stack

| Teknologi | Purpose |
|-----------|---------|
| [Vite](https://vitejs.dev/) | Build tool |
| [React 19](https://react.dev/) | UI library |
| [TypeScript](https://www.typescriptlang.org/) | Type safety |
| [Tailwind CSS v4](https://tailwindcss.com/) | Styling |
| [shadcn/ui](https://ui.shadcn.com/) | UI components |
| [Zustand](https://zustand-demo.pmnd.rs/) | State management |
| [Formik](https://formik.org/) + [Yup](https://github.com/jquense/yup) | Form handling & validation |
| [Lucide](https://lucide.dev/) | Icons |

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Buka [http://localhost:5173](http://localhost:5173) di browser.

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── ui/              # shadcn/ui components
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Textarea.tsx
│   │   │   ├── Select.tsx
│   │   │   ├── Badge.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Table.tsx
│   │   │   └── index.ts
│   │   ├── layout/         # Layout components
│   │   │   ├── Sidebar.tsx
│   │   │   ├── Topbar.tsx
│   │   │   ├── DashboardLayout.tsx
│   │   │   └── index.ts
│   │   └── StatCard.tsx    # Custom stat card
│   ├── design-system/
│   │   ├── tokens.ts        # Design tokens
│   │   └── index.ts
│   ├── stores/             # Zustand stores
│   │   ├── iocStore.ts
│   │   └── index.ts
│   ├── pages/               # Page components
│   │   ├── OverviewPage.tsx
│   │   ├── IocSubmissionForm.tsx
│   │   ├── IocFormSchema.ts
│   │   └── index.ts
│   ├── lib/
│   │   └── utils.ts         # Utility functions (cn)
│   ├── index.css            # Global styles + Tailwind
│   ├── App.tsx
│   └── main.tsx
├── components.json          # shadcn/ui config
├── vite.config.ts
└── tsconfig.json
```

## Design System

### Color Palette

| Token | Hex | Usage |
|-------|-----|-------|
| `bg-void` | `#080C10` | Main background |
| `bg-base` | `#0C1117` | Base background |
| `bg-panel` | `#111820` | Panel/card background |
| `bg-raised` | `#16202B` | Elevated elements |
| `bg-overlay` | `#1B2733` | Overlay background |
| `accent` | `#00E8C6` | Primary accent (teal) |
| `critical` | `#FF3B5C` | Critical severity |
| `high` | `#FF7A2F` | High severity |
| `medium` | `#FFD166` | Medium severity |
| `low` | `#06D6A0` | Low severity |
| `info` | `#4B9FFF` | Info severity |

### Typography

| Font | Usage |
|------|-------|
| Plus Jakarta Sans | Body text, UI |
| JetBrains Mono | Code, IPs, hashes |
| Syne | Display headings |

### Available Components

```tsx
import { Button, Input, Textarea, Select, Badge, Card, Table } from '@/components/ui'
import { StatCard } from '@/components/StatCard'
import { Sidebar, Topbar, DashboardLayout } from '@/components/layout'
```

### Button Variants

```tsx
<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="danger">Danger</Button>
<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>
<Button loading>Loading</Button>
```

### Badge Variants

```tsx
<Badge severity="critical">Critical</Badge>
<Badge severity="high">High</Badge>
<Badge severity="medium">Medium</Badge>
<Badge severity="low">Low</Badge>
<Badge severity="info">Info</Badge>
<Badge variant="outline">Outline</Badge>
```

### StatCard

```tsx
<StatCard
  label="Total IoCs"
  value="12,847"
  accent="accent"
  delta="+127 today"
  deltaDirection="up"
/>
```

## State Management (Zustand)

### IoC Store

```tsx
import { useIocStore } from '@/stores'

const { iocs, addIoc, updateIoc, setSelectedIoc } = useIocStore()
```

### App Store

```tsx
import { useAppStore } from '@/stores'

const { sidebarCollapsed, toggleSidebar, notifications } = useAppStore()
```

## Form Handling

IoC Submission Form menggunakan Formik + Yup dengan validasi per-tipe IOC:

```tsx
import { IocSubmissionForm } from '@/pages'

<IocSubmissionForm />
```

Validation schema tersedia di `IocFormSchema.ts` dengan regex validation untuk:
- IPv4/IPv6 addresses
- Domain names
- URLs (HTTP/HTTPS)
- MD5, SHA1, SHA256 hashes
- Email addresses
- ASN format (AS12345)

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## License

MIT
