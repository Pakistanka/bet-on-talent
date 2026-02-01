// Color palette (aligned with design references)
export const colors = {
  // Primary colors
  primary: '#1a1a2e',
  secondary: '#16213e',
  accent: '#0f3460',

  // Card (dark design)
  cardBackground: '#363636',
  cardBorder: '#4a4a4a',

  // Status colors (design refs)
  live: '#22c55e', // Green for live minute ring
  liveText: '#FACC15', // Yellow for "LIVE" text
  finished: '#2DE13B', // Green for "ENDED" / "FT"
  finishedLight: '#86efac',
  cancelled: '#ef4444', // Red for "CANCELLED"
  cancelledLight: '#fca5a5',
  upcoming: '#9ca3af', // Gray for prematch date/time
  halftime: '#f59e0b',
  halftimeLight: '#fcd34d',

  // UI colors
  background: '#1f1f1f',
  backgroundDark: '#2a2a2a',
  surface: '#363636',
  border: '#4a4a4a',
  borderLight: '#525252',

  // Text on dark cards
  textPrimary: '#ffffff',
  textSecondary: '#d1d5db',
  textLight: '#9ca3af',
  textWhite: '#ffffff',

  // Score colors
  scoreHome: '#ffffff',
  scoreAway: '#ffffff',

  // Circle outline (prematch/cancelled)
  circleOutline: '#9ca3af',
};

// Typography
export const typography = {
  fontFamily: "'Barlow', sans-serif",
  fontSize: {
    xs: '0.75rem',    // 12px
    sm: '0.875rem',   // 14px
    base: '1rem',     // 16px
    lg: '1.125rem',   // 18px
    xl: '1.25rem',    // 20px
    '2xl': '1.5rem',  // 24px
    '3xl': '1.875rem', // 30px
  },
  fontWeight: {
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
  lineHeight: {
    tight: 1.25,
    normal: 1.5,
    relaxed: 1.75,
  },
};

// Spacing scale
export const spacing = {
  xs: '0.25rem',   // 4px
  sm: '0.5rem',    // 8px
  md: '1rem',      // 16px
  lg: '1.5rem',    // 24px
  xl: '2rem',      // 32px
  '2xl': '3rem',   // 48px
  '3xl': '4rem',   // 64px
};

// Breakpoints for responsive design
export const breakpoints = {
  mobile: '768px',
  tablet: '1024px',
  desktop: '1280px',
};

// Media queries
export const media = {
  mobile: `@media (max-width: ${breakpoints.mobile})`,
  tablet: `@media (min-width: ${breakpoints.mobile}) and (max-width: ${breakpoints.tablet})`,
  desktop: `@media (min-width: ${breakpoints.tablet})`,
  desktopLarge: `@media (min-width: ${breakpoints.desktop})`,
};

// Border radius
export const borderRadius = {
  sm: '0.25rem',   // 4px
  md: '0.5rem',    // 8px
  lg: '0.75rem',   // 12px
  xl: '1rem',      // 16px
  full: '9999px',
};

// Shadows
export const shadows = {
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
  xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
};

// Transitions
export const transitions = {
  fast: '150ms ease-in-out',
  normal: '250ms ease-in-out',
  slow: '350ms ease-in-out',
};

// Z-index scale
export const zIndex = {
  dropdown: 1000,
  sticky: 1020,
  fixed: 1030,
  modalBackdrop: 1040,
  modal: 1050,
  popover: 1060,
  tooltip: 1070,
};

// Complete theme object
export const theme = {
  colors,
  typography,
  spacing,
  breakpoints,
  media,
  borderRadius,
  shadows,
  transitions,
  zIndex,
};

export type Theme = typeof theme;
