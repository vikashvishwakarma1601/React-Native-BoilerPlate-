const palette = {
  // Brand
  primary: '#FFD24A', // bright yellow (cta)
  primary600: '#E6B800', // darker yellow for pressed states
  accent: '#2DD4BF', // mint/teal accent used on cards and small badges
  accentLight: '#E8FFFA', // very light accent background

  // Neutrals
  background: '#F5F7F8', // app background (soft off-white)
  surface: '#FFFFFF', // card / panel background
  elevated: '#F8FAFB', // slightly elevated surface
  border: '#E5E7EB', // subtle border
  placeholder: '#D1D5DB', // input placeholder / disabled

  // Text
  text: '#0F1724', // primary text (very dark)
  subText: '#6B7280', // secondary text / captions
  muted: '#9CA3AF', // disabled text

  // Status
  success: '#10B981', // success / positive
  info: '#60A5FA', // informational
  danger: '#EF4444', // errors / negative

  // Special (shadows & overlays)
  shadow: 'rgba(15,23,36,0.06)',
  overlay: 'rgba(15,23,36,0.35)',
} as const

export const colors = {
  /**
   * The palette is available to use, but prefer using the name.
   * This is only included for rare, one-off cases. Try to use
   * semantic names as much as possible.
   */
  palette,
  /**
   * A helper for making something see-thru.
   */
  transparent: 'rgba(0, 0, 0, 0)',
  /**
   * The default text color in many components.
   */
  text: palette.text,
  /**
   * Secondary text information.
   */
  textDim: palette.subText,
  /**
   * The default color of the screen background.
   */
  background: palette.background,
  /**
   * The default border color.
   */
  border: palette.border,
  /**
   * The main tinting color.
   */
  tint: palette.primary,
  /**
   * The inactive tinting color.
   */
  tintInactive: palette.subText,
  /**
   * A subtle color used for lines.
   */
  separator: palette.border,
  /**
   * Error messages.
   */
  error: palette.danger,
  /**
   * Error Background.
   */
  errorBackground: palette.danger,
} as const

export const colorHelpers = {
  withOpacity: (hex: string, opacity: number) => {
    // expects hex like #RRGGBB and opacity 0-1
    const h = hex.replace('#', '')
    const r = parseInt(h.substring(0, 2), 16)
    const g = parseInt(h.substring(2, 4), 16)
    const b = parseInt(h.substring(4, 6), 16)
    return `rgba(${r}, ${g}, ${b}, ${opacity})`
  },
}
