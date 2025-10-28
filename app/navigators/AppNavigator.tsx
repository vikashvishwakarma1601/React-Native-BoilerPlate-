/**
 * The app navigator is used for the primary navigation flows of your app.
 * This is a simple boilerplate navigator with just one screen.
 */
import { NavigationContainer } from "@react-navigation/native"
import { createNativeStackNavigator } from "@react-navigation/native-stack"

import type { AppStackParamList, NavigationProps } from "./navigationTypes"
import { navigationRef, useBackButtonHandler } from "./navigationUtilities"

import Config from "@/config"
import { ContextExampleScreen } from "@/screens/ContextExampleScreen"
import { ErrorBoundary } from "@/screens/ErrorScreen/ErrorBoundary"
import { HelloWorldScreen } from "@/screens/HelloWorldScreen"
import { useAppTheme } from "@/theme/context"

/**
 * This is a list of all the route names that will exit the app if the back button
 * is pressed while in that screen. Only affects Android.
 */
const exitRoutes = Config.exitRoutes

// Documentation: https://reactnavigation.org/docs/stack-navigator/
const Stack = createNativeStackNavigator<AppStackParamList>()

const AppStack = () => {
  const {
    theme: { colors },
  } = useAppTheme()

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        navigationBarColor: colors.background,
        contentStyle: {
          backgroundColor: colors.background,
        },
      }}
      initialRouteName="HelloWorld"
    >
      <Stack.Screen name="HelloWorld" component={HelloWorldScreen} />
      <Stack.Screen name="ContextExample" component={ContextExampleScreen} />
      {/* BOILERPLATE_GENERATOR_ANCHOR_APP_STACK_SCREENS */}
    </Stack.Navigator>
  )
}

export const AppNavigator = (props: NavigationProps) => {
  const { navigationTheme } = useAppTheme()

  useBackButtonHandler((routeName) => exitRoutes.includes(routeName))

  return (
    <NavigationContainer ref={navigationRef} theme={navigationTheme} {...props}>
      <ErrorBoundary catchErrors={Config.catchErrors}>
        <AppStack />
      </ErrorBoundary>
    </NavigationContainer>
  )
}
