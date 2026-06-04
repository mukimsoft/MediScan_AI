export const colors = {
  primary: '#006D77',
  secondary: '#83C5BE',
  accent: '#EDF6F9',
  background: '#F8F9FA',
  surface: '#FFFFFF',
  text: '#1D3557',
  textLight: '#6C757D',
  error: '#E63946',
  success: '#2A9D8F',
  warning: '#E9C46A',
  border: '#DEE2E6',
  white: '#FFFFFF',
  black: '#000000',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const fontSize = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 24,
  xxl: 32,
} as const;

export const borderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
} as const;

export const theme = {
  colors,
  spacing,
  fontSize,
  borderRadius,
} as const;

export type Theme = typeof theme;