import { createContext, ReactNode, useContext, useReducer } from "react"

// ============================================================================
// STEP 1: Define your context types
// ============================================================================

export interface ExampleState {
  // Define your state properties here
  // Example:
  isLoading: boolean
  data: string[]
  error: string | null
}

export interface ExampleContextType {
  state: ExampleState
  actions: {
    // Define your action methods here
    // Example:
    setLoading: (loading: boolean) => void
    setData: (data: string[]) => void
    setError: (error: string | null) => void
  }
}

// ============================================================================
// STEP 2: Define action types (for reducer pattern)
// ============================================================================

type ExampleAction =
  // Define your action types here
  // Example:
  | { type: "SET_LOADING"; payload: boolean }
  | { type: "SET_DATA"; payload: string[] }
  | { type: "SET_ERROR"; payload: string | null }

// ============================================================================
// STEP 3: Define initial state
// ============================================================================

const initialState: ExampleState = {
  // Set your initial state values here
  // Example:
  isLoading: false,
  data: [],
  error: null,
}

// ============================================================================
// STEP 4: Create reducer (for complex state management)
// ============================================================================

function exampleReducer(state: ExampleState, action: ExampleAction): ExampleState {
  switch (action.type) {
    // Handle your action types here
    // Example:
    case "SET_LOADING":
      return { ...state, isLoading: action.payload }
    case "SET_DATA":
      return { ...state, data: action.payload, error: null }
    case "SET_ERROR":
      return { ...state, error: action.payload, isLoading: false }
    default:
      return state
  }
}

// ============================================================================
// STEP 5: Create context
// ============================================================================

const ExampleContext = createContext<ExampleContextType | undefined>(undefined)

// ============================================================================
// STEP 6: Create provider component
// ============================================================================

interface ExampleProviderProps {
  children: ReactNode
}

export function ExampleProvider({ children }: ExampleProviderProps) {
  // Choose one of these patterns:

  // Pattern A: Simple state (useState)
  // const [state, setState] = useState<ExampleState>(initialState)

  // Pattern B: Complex state (useReducer)
  const [state, dispatch] = useReducer(exampleReducer, initialState)

  // ============================================================================
  // STEP 7: Define actions
  // ============================================================================

  const actions = {
    // Implement your action methods here
    // Example for useState pattern:
    // setLoading: (loading: boolean) => {
    //   setState(prev => ({ ...prev, isLoading: loading }))
    // },

    // Example for useReducer pattern:
    setLoading: (loading: boolean) => {
      dispatch({ type: "SET_LOADING", payload: loading })
    },
    setData: (data: string[]) => {
      dispatch({ type: "SET_DATA", payload: data })
    },
    setError: (error: string | null) => {
      dispatch({ type: "SET_ERROR", payload: error })
    },
  }

  const value: ExampleContextType = {
    state,
    actions,
  }

  return <ExampleContext.Provider value={value}>{children}</ExampleContext.Provider>
}

// ============================================================================
// STEP 8: Create custom hook
// ============================================================================

export function useExample() {
  const context = useContext(ExampleContext)
  if (context === undefined) {
    throw new Error("useExample must be used within an ExampleProvider")
  }
  return context
}

// ============================================================================
// USAGE INSTRUCTIONS:
// ============================================================================
/*
1. Replace Example with your actual context name (e.g., UserContext, ProductContext)
2. Replace example with lowercase version (e.g., userContext, productContext)
3. Define your state properties in ExampleState interface
4. Define your action methods in actions object
5. Implement your reducer logic if using useReducer pattern
6. Wrap your app or component tree with the Provider
7. Use the custom hook in your components

Example usage in a component:
```tsx
import { useExample } from '@/context/ExampleContext'

function MyComponent() {
  const { state, actions } = useExample()

  return (
    <View>
      <Text>{state.someProperty}</Text>
      <Button onPress={actions.someAction} title="Action" />
    </View>
  )
}
```

Example provider setup in App.tsx:
```tsx
import { ExampleProvider } from '@/context/ExampleContext'

export function App() {
  return (
    <ExampleProvider>
      <YourAppContent />
    </ExampleProvider>
  )
}
```
*/
