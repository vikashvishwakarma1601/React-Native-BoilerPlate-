import { useEffect, useLayoutEffect } from 'react'

import { Platform } from 'react-native'

import { useNavigation } from '@react-navigation/native'

/**
 * A hook that can be used to easily set the header of a react-navigation screen from within the screen's component.
 * @see [Documentation and Examples]{@link https://github.com/vikashvishwakarma/boilerplate/app/utils/useHeader.tsx/}
 * @param {object} headerProps - The props for the header.
 * @param {any[]} deps - The dependencies to watch for changes to update the header.
 */
export function useHeader(
  headerProps: { title?: string; leftIcon?: string; rightIcon?: string },
  deps: Parameters<typeof useLayoutEffect>[1] = [],
) {
  const navigation = useNavigation()

  /**
   * We need to have multiple implementations of this hook for web and mobile.
   * Web needs to use useEffect to avoid a rendering loop.
   * In mobile and also to avoid a visible header jump when navigating between screens, we use
   * `useLayoutEffect`, which will apply the settings before the screen renders.
   */
  const usePlatformEffect = Platform.OS === 'web' ? useEffect : useLayoutEffect

  // To avoid a visible header jump when navigating between screens, we use
  // `useLayoutEffect`, which will apply the settings before the screen renders.
  usePlatformEffect(() => {
    navigation.setOptions({
      headerShown: true,
      title: headerProps.title || 'BoilerPlate',
    })
    // intentionally created API to have user set when they want to update the header via `deps`
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, navigation])
}
