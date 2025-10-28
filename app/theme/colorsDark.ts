const palette = {
  // Brand
  primary: '#FFD24A', // bright yellow (cta) - same as light mode for brand consistency
  primary600: '#E6B800', // darker yellow for pressed states
  accent: '#2DD4BF', // mint/teal accent used on cards and small badges
  accentLight: '#1a3d4a', // dark mint background for dark mode

  // Neutrals - inverted for dark mode
  background: '#0F1724', // dark app background
  surface: '#1A1F21', // card / panel background (dark surface)
  elevated: '#24292D', // slightly elevated dark surface
  border: '#2D3438', // subtle border
  placeholder: '#4d5556', // input placeholder / disabled

  // Text
  text: '#FFFFFF', // primary text (white for dark mode)
  subText: '#a1a6a7', // secondary text / captions
  muted: '#6c7375', // disabled text

  // Status
  success: '#10B981', // success / positive - same as light mode
  info: '#60A5FA', // informational - same as light mode
  danger: '#EF4444', // errors / negative - same as light mode

  // Special (shadows & overlays)
  shadow: 'rgba(0, 0, 0, 0.3)',
  overlay: 'rgba(0, 0, 0, 0.6)',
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
