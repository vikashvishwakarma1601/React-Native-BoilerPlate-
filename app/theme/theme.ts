import { colorHelpers, colors as colorsLight } from './colors'
import { colors as colorsDark } from './colorsDark'
import { radii } from './radii'
import { spacing, spacing as spacingLight } from './spacing'
import { spacing as spacingDark } from './spacingDark'
import { timing } from './timing'
import type { Theme } from './types'
import { typography } from './typography'

// Here we define our themes.
export const lightTheme: Theme = {
  colors: colorsLight,
  spacing: spacingLight,
  radii,
  typography,
  timing,
  isDark: false,
  // Component tokens
  button: {
    height: 48,
    borderRadius: radii.lg,
    textTransform: 'none' as const,
  },

  card: {
    backgroundColor: colorsLight.palette.surface,
    borderRadius: radii.md,
    padding: spacing.md,
    shadowColor: colorsLight.palette.shadow,
    shadowOpacity: 1,
  },

  input: {
    backgroundColor: colorsLight.palette.elevated,
    borderColor: colorsLight.border,
    borderRadius: radii.sm,
    padding: spacing.sm,
  },

  badge: {
    backgroundColor: colorsLight.palette.accent,
    textColor: colorsLight.palette.surface,
    borderRadius: radii.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
  },

  // Utility functions
  utils: {
    translucentPrimary: (opacity = 0.12) =>
      colorHelpers.withOpacity(colorsLight.palette.primary, opacity),
    focusRing: (opacity = 0.14) =>
      colorHelpers.withOpacity(colorsLight.palette.accent, opacity),
  },
}
export const darkTheme: Theme = {
  colors: colorsDark,
  spacing: spacingDark,
  radii,
  typography,
  timing,
  isDark: true,
  // Component tokens
  button: {
    height: 48,
    borderRadius: radii.lg,
    textTransform: 'none' as const,
  },

  card: {
    backgroundColor: colorsDark.palette.surface,
    borderRadius: radii.md,
    padding: spacing.md,
    shadowColor: colorsDark.palette.shadow,
    shadowOpacity: 1,
  },

  input: {
    backgroundColor: colorsDark.palette.elevated,
    borderColor: colorsDark.border,
    borderRadius: radii.sm,
    padding: spacing.sm,
  },

  badge: {
    backgroundColor: colorsDark.palette.accent,
    textColor: colorsDark.palette.surface,
    borderRadius: radii.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
  },

  // Utility functions
  utils: {
    translucentPrimary: (opacity = 0.12) =>
      colorHelpers.withOpacity(colorsDark.palette.primary, opacity),
    focusRing: (opacity = 0.14) =>
      colorHelpers.withOpacity(colorsDark.palette.accent, opacity),
  },
}
