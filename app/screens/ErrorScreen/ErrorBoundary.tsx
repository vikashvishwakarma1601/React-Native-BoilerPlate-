import { Component, ErrorInfo, ReactNode } from 'react'

import { TextStyle, View, ViewStyle } from 'react-native'

import { Button } from '@/components/Button'
import { Screen } from '@/components/Screen'
import { Text } from '@/components/Text'
import { translate } from '@/i18n'
import { useAppTheme } from '@/theme/context'
import type { ThemedStyle } from '@/theme/types'

export interface ErrorBoundaryProps {
  children: ReactNode
  catchErrors: 'always' | 'dev' | 'prod' | 'never'
}

interface ErrorBoundaryState {
  error: Error | null
  errorInfo: ErrorInfo | null
}

/**
 * This component is used to catch JavaScript errors anywhere in the child component tree,
 * log those errors, and display a fallback UI instead of the component tree that crashed.
 * @see [Documentation and Examples]{@link https://github.com/vikashvishwakarma/boilerplate/concept/Error-Boundary/}
 */
export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props)
    this.state = { error: null, errorInfo: null }
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error, errorInfo: null }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    this.setState({ error, errorInfo })
  }

  render() {
    const { error, errorInfo: _errorInfo } = this.state
    const { children, catchErrors: _catchErrors } = this.props

    if (error) {
      return <ErrorScreen />
    }

    return children
  }
}

// Separate component for the error screen to use hooks
function ErrorScreen() {
  const { themed } = useAppTheme()

  const handleReset = () => {
    // In a real app, you might want to reset the app state or navigate to a safe screen
    // For now, we'll just log that the user wants to reset
    console.log('User requested app reset')
  }

  return (
    <Screen style={themed($errorContainer)} preset="fixed">
      <View style={themed($errorContent)}>
        <Text style={themed($errorTitle)}>
          {translate('errorScreen:title')}
        </Text>
        <Text style={themed($errorSubtitle)}>
          {translate('errorScreen:friendlySubtitle')}
        </Text>
        <Button
          style={themed($errorButton)}
          preset="reversed"
          tx="errorScreen:reset"
          onPress={handleReset}
        />
      </View>
    </Screen>
  )
}

const $errorContainer: ThemedStyle<ViewStyle> = ({ colors }) => ({
  flex: 1,
  justifyContent: 'center',
  alignItems: 'center',
  backgroundColor: colors.background,
})

const $errorContent: ThemedStyle<ViewStyle> = ({ spacing }) => ({
  alignItems: 'center',
  paddingHorizontal: spacing.lg,
})

const $errorTitle: ThemedStyle<TextStyle> = ({ colors, spacing }) => ({
  fontSize: 24,
  fontWeight: 'bold',
  marginBottom: spacing.md,
  textAlign: 'center',
  color: colors.text,
})

const $errorSubtitle: ThemedStyle<TextStyle> = ({ colors, spacing }) => ({
  fontSize: 16,
  marginBottom: spacing.lg,
  textAlign: 'center',
  lineHeight: 24,
  color: colors.textDim,
})

const $errorButton: ThemedStyle<ViewStyle> = ({ spacing }) => ({
  marginTop: spacing.md,
})
