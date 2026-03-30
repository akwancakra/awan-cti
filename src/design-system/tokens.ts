export const colors = {
  background: {
    void: '#080C10',
    base: '#0C1117',
    panel: '#111820',
    raised: '#16202B',
    overlay: '#1B2733',
  },
  border: {
    subtle: 'rgba(255,255,255,0.04)',
    dim: 'rgba(255,255,255,0.08)',
    mid: 'rgba(255,255,255,0.12)',
  },
  text: {
    ghost: 'rgba(255,255,255,0.2)',
    muted: 'rgba(255,255,255,0.4)',
    dim: 'rgba(255,255,255,0.6)',
    base: 'rgba(255,255,255,0.82)',
    bright: '#FFFFFF',
  },
  accent: {
    DEFAULT: '#00E8C6',
    dim: 'rgba(0,232,198,0.15)',
    glow: 'rgba(0,232,198,0.35)',
  },
  severity: {
    critical: {
      DEFAULT: '#FF3B5C',
      dim: 'rgba(255,59,92,0.15)',
    },
    high: {
      DEFAULT: '#FF7A2F',
      dim: 'rgba(255,122,47,0.15)',
    },
    medium: {
      DEFAULT: '#FFD166',
      dim: 'rgba(255,209,102,0.15)',
    },
    low: {
      DEFAULT: '#06D6A0',
      dim: 'rgba(6,214,160,0.12)',
    },
    info: {
      DEFAULT: '#4B9FFF',
      dim: 'rgba(75,159,255,0.12)',
    },
  },
} as const

export const typography = {
  fontFamily: {
    sans: ['Geist Variable', 'system-ui', 'sans-serif'],
    mono: ['Geist Mono Variable', 'monospace'],
    display: ['Syne', 'Geist Variable', 'sans-serif'],
  },
  fontSize: {
    xs: ['11px', { lineHeight: '16px' }],
    sm: ['13px', { lineHeight: '20px' }],
    base: ['14px', { lineHeight: '22px' }],
    lg: ['16px', { lineHeight: '24px' }],
    xl: ['18px', { lineHeight: '28px' }],
    '2xl': ['24px', { lineHeight: '32px' }],
    '3xl': ['28px', { lineHeight: '36px' }],
    '4xl': ['36px', { lineHeight: '40px' }],
    '5xl': ['48px', { lineHeight: '1.1' }],
  },
  fontWeight: {
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    extrabold: 800,
  },
  letterSpacing: {
    tight: '-0.03em',
    normal: '-0.02em',
    wide: '0.1em',
  },
} as const

export const spacing = {
  0: '0px',
  1: '4px',
  2: '8px',
  3: '12px',
  4: '16px',
  5: '20px',
  6: '24px',
  8: '32px',
  10: '40px',
  12: '48px',
  16: '64px',
} as const

export const borderRadius = {
  sm: '4px',
  md: '8px',
  lg: '12px',
  xl: '16px',
  full: '9999px',
} as const

export const shadows = {
  panel: '0 1px 3px rgba(0,0,0,0.5), 0 4px 16px rgba(0,0,0,0.3)',
  card: '0 2px 8px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.08)',
  glow: '0 0 24px rgba(0,232,198,0.35)',
} as const

export const tokens = {
  colors,
  typography,
  spacing,
  borderRadius,
  shadows,
} as const

export type DesignTokens = typeof tokens
