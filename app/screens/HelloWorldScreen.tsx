import { TextStyle, View, ViewStyle } from "react-native"

import { Button } from "@/components/Button"
import { Screen } from "@/components/Screen"
import { Text } from "@/components/Text"
import { translate } from "@/i18n"
import type { AppStackScreenProps } from "@/navigators/navigationTypes"
import { useAppTheme } from "@/theme/context"
import type { ThemedStyle } from "@/theme/types"

/**
 * A simple Hello World screen for the boilerplate
 */
export function HelloWorldScreen({ navigation }: AppStackScreenProps<"HelloWorld">) {
  const { themed } = useAppTheme()

  const navigateToContextExample = () => {
    navigation.navigate("ContextExample")
  }

  return (
    <Screen style={themed($screen)} preset="scroll">
      <View style={themed($content)}>
        <Text style={themed($title)}>{translate("helloWorldScreen:title")}</Text>
        <Text style={themed($subtitle)}>{translate("helloWorldScreen:subtitle")}</Text>
        <Text style={themed($description)}>{translate("helloWorldScreen:description")}</Text>
        <Button
          style={themed($button)}
          preset="filled"
          text="View Context Examples"
          onPress={navigateToContextExample}
        />
      </View>
    </Screen>
  )
}

const $screen: ThemedStyle<ViewStyle> = ({ colors, spacing }) => ({
  backgroundColor: colors.background,
  marginVertical: spacing.xxxl,
})

const $content: ThemedStyle<ViewStyle> = ({ spacing }) => ({
  flex: 1,
  justifyContent: "center",
  alignItems: "center",
  paddingHorizontal: spacing.lg,
})

const $title: ThemedStyle<TextStyle> = ({ colors, spacing }) => ({
  fontSize: 32,
  fontWeight: "bold",
  marginBottom: spacing.md,
  textAlign: "center",
  color: colors.text,
})

const $subtitle: ThemedStyle<TextStyle> = ({ colors, spacing }) => ({
  fontSize: 20,
  fontWeight: "600",
  marginBottom: spacing.lg,
  textAlign: "center",
  color: colors.textDim,
})

const $description: ThemedStyle<TextStyle> = ({ colors, spacing }) => ({
  fontSize: 16,
  lineHeight: 24,
  maxWidth: 300,
  textAlign: "center",
  color: colors.textDim,
  marginBottom: spacing.xl,
})

const $button: ThemedStyle<ViewStyle> = ({ spacing }) => ({
  marginTop: spacing.md,
})
