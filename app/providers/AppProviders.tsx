import { ReactNode } from "react"

import { ExampleProvider } from "@/context/ExampleContext"
import { UserProvider } from "@/context/UserContext"
import { ThemeProvider } from "@/theme/context"

/**
 * Context Providers Setup Example
 *
 * This file demonstrates how to properly set up context providers
 * in your React Native application. You can copy this pattern to
 * your main App.tsx file.
 */

interface AppProvidersProps {
  children: ReactNode
}

/**
 * Wrapper component that provides all context providers
 * Order matters: outer providers can access inner providers
 */
export function AppProviders({ children }: AppProvidersProps) {
  return (
    <ThemeProvider>
      <UserProvider>
        <ExampleProvider>{children}</ExampleProvider>
      </UserProvider>
    </ThemeProvider>
  )
}

/**
 * Alternative: Individual provider setup
 * Use this if you want to conditionally include providers
 */
export function ConditionalProviders({ children }: AppProvidersProps) {
  return (
    <ThemeProvider>
      {/* Only include UserProvider if authentication is needed */}
      <UserProvider>
        {/* Only include ExampleProvider for development/demo */}
        {__DEV__ && <ExampleProvider>{children}</ExampleProvider>}
        {!__DEV__ && children}
      </UserProvider>
    </ThemeProvider>
  )
}

/**
 * Usage in App.tsx:
 *
 * ```tsx
 * import { AppProviders } from './providers/AppProviders'
 *
 * export function App() {
 *   return (
 *     <AppProviders>
 *       <YourAppContent />
 *     </AppProviders>
 *   )
 * }
 * ```
 */

/**
 * Provider Order Best Practices:
 *
 * 1. ThemeProvider - Should be outermost (other providers may need theme)
 * 2. Authentication/User providers - Usually second
 * 3. Feature-specific providers - Order by dependency
 * 4. Navigation providers - Usually innermost
 *
 * Example order:
 * - ThemeProvider
 * - UserProvider (authentication)
 * - NotificationProvider
 * - DataProvider
 * - NavigationProvider
 */
