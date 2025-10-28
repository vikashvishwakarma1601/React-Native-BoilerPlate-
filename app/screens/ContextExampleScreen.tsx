import { TextStyle, View, ViewStyle } from "react-native"

import { Button } from "@/components/Button"
import { Card } from "@/components/Card"
import { Screen } from "@/components/Screen"
import { Text } from "@/components/Text"
import { useExample } from "@/context/ExampleContext"
import { useUser } from "@/context/UserContext"
import { useAppTheme } from "@/theme/context"
import type { ThemedStyle } from "@/theme/types"

/**
 * Example component demonstrating context usage patterns
 * This shows how to use both simple state and complex reducer contexts
 */
export function ContextExampleScreen() {
  const { themed } = useAppTheme()
  const { state: exampleState, actions: exampleActions } = useExample()
  const { state: userState, actions: userActions } = useUser()

  const handleLogin = () => {
    userActions.login({
      id: "1",
      name: "John Doe",
      email: "john@example.com",
    })
  }

  const handleLogout = () => {
    userActions.logout()
  }

  const handleFetchData = () => {
    exampleActions.fetchData()
  }

  return (
    <Screen style={themed($screen)} preset="scroll">
      <View style={themed($container)}>
        <Text preset="heading" style={themed($title)}>
          Context Usage Examples
        </Text>

        {/* User Context Example */}
        <Card style={themed($card)}>
          <Text preset="subheading" style={themed($cardTitle)}>
            User Context (Simple State)
          </Text>
          <Text style={themed($status)}>
            Status: {userState.isLoggedIn ? "Logged In" : "Logged Out"}
          </Text>
          {userState.user && (
            <Text style={themed($userInfo)}>
              User: {userState.user.name} ({userState.user.email})
            </Text>
          )}
          <View style={themed($buttonContainer)}>
            <Button
              style={themed($button)}
              preset="filled"
              text={userState.isLoggedIn ? "Logout" : "Login"}
              onPress={userState.isLoggedIn ? handleLogout : handleLogin}
            />
          </View>
        </Card>

        {/* Example Context Example */}
        <Card style={themed($card)}>
          <Text preset="subheading" style={themed($cardTitle)}>
            Example Context (Reducer Pattern)
          </Text>
          <Text style={themed($status)}>Loading: {exampleState.isLoading ? "Yes" : "No"}</Text>
          <Text style={themed($status)}>Counter: {exampleState.counter}</Text>
          <Text style={themed($status)}>Data Items: {exampleState.data.length}</Text>
          {exampleState.error && <Text style={themed($error)}>Error: {exampleState.error}</Text>}
          <View style={themed($buttonContainer)}>
            <Button
              style={themed($button)}
              preset="filled"
              text="Fetch Data"
              onPress={handleFetchData}
            />
            <Button
              style={themed($button)}
              preset="default"
              text="Increment"
              onPress={exampleActions.incrementCounter}
            />
            <Button
              style={themed($button)}
              preset="default"
              text="Decrement"
              onPress={exampleActions.decrementCounter}
            />
            <Button
              style={themed($button)}
              preset="reversed"
              text="Reset"
              onPress={exampleActions.resetCounter}
            />
          </View>
        </Card>

        {/* Data Display */}
        {exampleState.data.length > 0 && (
          <Card style={themed($card)}>
            <Text preset="subheading" style={themed($cardTitle)}>
              Fetched Data
            </Text>
            {exampleState.data.map((item, index) => (
              <Text key={index} style={themed($dataItem)}>
                • {item}
              </Text>
            ))}
          </Card>
        )}
      </View>
    </Screen>
  )
}

// ============================================================================
// Styles
// ============================================================================

const $screen: ThemedStyle<ViewStyle> = ({ colors }) => ({
  backgroundColor: colors.background,
})

const $container: ThemedStyle<ViewStyle> = ({ spacing }) => ({
  flex: 1,
  paddingHorizontal: spacing.lg,
  paddingVertical: spacing.xl,
})

const $title: ThemedStyle<TextStyle> = ({ colors, spacing }) => ({
  color: colors.text,
  marginBottom: spacing.xl,
  textAlign: "center",
})

const $card: ThemedStyle<ViewStyle> = ({ spacing }) => ({
  marginBottom: spacing.lg,
})

const $cardTitle: ThemedStyle<TextStyle> = ({ colors, spacing }) => ({
  color: colors.text,
  marginBottom: spacing.md,
})

const $status: ThemedStyle<TextStyle> = ({ colors, spacing }) => ({
  color: colors.textDim,
  marginBottom: spacing.sm,
})

const $userInfo: ThemedStyle<TextStyle> = ({ colors, spacing }) => ({
  color: colors.text,
  marginBottom: spacing.md,
  fontWeight: "600",
})

const $error: ThemedStyle<TextStyle> = ({ colors, spacing }) => ({
  color: colors.error,
  marginBottom: spacing.md,
})

const $buttonContainer: ThemedStyle<ViewStyle> = ({ spacing }) => ({
  flexDirection: "row",
  flexWrap: "wrap",
  gap: spacing.sm,
  marginTop: spacing.md,
})

const $button: ThemedStyle<ViewStyle> = () => ({
  flex: 1,
  minWidth: 100,
})

const $dataItem: ThemedStyle<TextStyle> = ({ colors, spacing }) => ({
  color: colors.textDim,
  marginBottom: spacing.xs,
})
