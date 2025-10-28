// TODO: write documentation about fonts and typography along with guides on how to add custom fonts in own
// markdown file and add links from here

import { Platform } from 'react-native'

import {
  Inter_100Thin as interThin,
  Inter_200ExtraLight as interExtraLight,
  Inter_300Light as interLight,
  Inter_400Regular as interRegular,
  Inter_500Medium as interMedium,
  Inter_600SemiBold as interSemiBold,
  Inter_700Bold as interBold,
  Inter_800ExtraBold as interExtraBold,
  Inter_900Black as interBlack,
} from '@expo-google-fonts/inter'
import {
  SpaceGrotesk_300Light as spaceGroteskLight,
  SpaceGrotesk_400Regular as spaceGroteskRegular,
  SpaceGrotesk_500Medium as spaceGroteskMedium,
  SpaceGrotesk_600SemiBold as spaceGroteskSemiBold,
  SpaceGrotesk_700Bold as spaceGroteskBold,
} from '@expo-google-fonts/space-grotesk'

export const customFontsToLoad = {
  interThin,
  interExtraLight,
  interLight,
  interRegular,
  interMedium,
  interSemiBold,
  interBold,
  interExtraBold,
  interBlack,
  spaceGroteskLight,
  spaceGroteskRegular,
  spaceGroteskMedium,
  spaceGroteskSemiBold,
  spaceGroteskBold,
}

const fonts = {
  inter: {
    thin: 'interThin',
    extraLight: 'interExtraLight',
    light: 'interLight',
    normal: 'interRegular',
    medium: 'interMedium',
    semiBold: 'interSemiBold',
    bold: 'interBold',
    extraBold: 'interExtraBold',
    black: 'interBlack',
  },
  spaceGrotesk: {
    // Cross-platform Google font.
    light: 'spaceGroteskLight',
    normal: 'spaceGroteskRegular',
    medium: 'spaceGroteskMedium',
    semiBold: 'spaceGroteskSemiBold',
    bold: 'spaceGroteskBold',
  },
  helveticaNeue: {
    // iOS only font.
    thin: 'HelveticaNeue-Thin',
    light: 'HelveticaNeue-Light',
    normal: 'Helvetica Neue',
    medium: 'HelveticaNeue-Medium',
  },
  courier: {
    // iOS only font.
    normal: 'Courier',
  },
  sansSerif: {
    // Android only font.
    thin: 'sans-serif-thin',
    light: 'sans-serif-light',
    normal: 'sans-serif',
    medium: 'sans-serif-medium',
  },
  monospace: {
    // Android only font.
    normal: 'monospace',
  },
}

export const typography = {
  /**
   * The fonts are available to use, but prefer using the semantic name.
   */
  fonts,
  /**
   * The primary font. Used in most places.
   * Using Inter font for modern, clean fintech look
   */
  primary: fonts.inter,
  /**
   * An alternate font used for perhaps titles and stuff.
   * Using Inter for consistency across the app
   */
  secondary: fonts.inter,
  /**
   * Lets get fancy with a monospace font!
   */
  inter: Platform.select({ ios: fonts.inter, android: fonts.inter }),
  code: Platform.select({ ios: fonts.courier, android: fonts.monospace }),

  weights: {
    regular: '400',
    medium: '500',
    bold: '700',
  },
  sizes: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 22,
    title: 28,
  },
  lineHeights: {
    xs: 16,
    sm: 20,
    base: 22,
    lg: 26,
  },
}
