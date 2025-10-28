import { TextStyle, View, ViewStyle } from 'react-native'

import { Button } from '@/components/Button'
import { Card } from '@/components/Card'
import { Screen } from '@/components/Screen'
import { Text } from '@/components/Text'
import { useAppTheme } from '@/theme/context'
import type { ThemedStyle } from '@/theme/types'

/**
 * Example component demonstrating proper styling conventions
 * This follows the same patterns used in the Udhari app
 */
export function ExampleComponent() {
  const { themed } = useAppTheme()

  return (
    <Screen style={themed($screen)} preset="scroll">
      <View style={themed($container)}>
        <Card style={themed($card)}>
          <Text preset="heading" style={themed($title)}>
            Example Component
          </Text>
          <Text style={themed($description)}>
            This component demonstrates the proper styling conventions used
            throughout the boilerplate.
          </Text>
          <Button
            style={themed($button)}
            preset="filled"
            text="Click Me"
            onPress={() => console.log('Button pressed')}
          />
        </Card>
      </View>
    </Screen>
  )
}

// All styles use the $ prefix and ThemedStyle pattern
const $screen: ThemedStyle<ViewStyle> = ({ colors }) => ({
  backgroundColor: colors.background,
})

const $container: ThemedStyle<ViewStyle> = ({ spacing }) => ({
  flex: 1,
  paddingHorizontal: spacing.lg,
  paddingVertical: spacing.xl,
})

const $card: ThemedStyle<ViewStyle> = ({ spacing }) => ({
  marginBottom: spacing.md,
})

const $title: ThemedStyle<TextStyle> = ({ colors, spacing }) => ({
  color: colors.text,
  marginBottom: spacing.md,
})

const $description: ThemedStyle<TextStyle> = ({ colors, spacing }) => ({
  color: colors.textDim,
  marginBottom: spacing.lg,
  lineHeight: 20,
})

const $button: ThemedStyle<ViewStyle> = ({ spacing }) => ({
  marginTop: spacing.sm,
})
