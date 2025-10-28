import { createContext, ReactNode, useContext, useReducer } from "react"

// ============================================================================
// Context Types
// ============================================================================

export interface ExampleState {
  isLoading: boolean
  data: string[]
  error: string | null
  counter: number
}

export interface ExampleContextType {
  state: ExampleState
  actions: {
    setLoading: (loading: boolean) => void
    setData: (data: string[]) => void
    setError: (error: string | null) => void
    incrementCounter: () => void
    decrementCounter: () => void
    resetCounter: () => void
    fetchData: () => Promise<void>
  }
}

// ============================================================================
// Action Types
// ============================================================================

type ExampleAction =
  | { type: "SET_LOADING"; payload: boolean }
  | { type: "SET_DATA"; payload: string[] }
  | { type: "SET_ERROR"; payload: string | null }
  | { type: "INCREMENT_COUNTER" }
  | { type: "DECREMENT_COUNTER" }
  | { type: "RESET_COUNTER" }

// ============================================================================
// Initial State
// ============================================================================

const initialState: ExampleState = {
  isLoading: false,
  data: [],
  error: null,
  counter: 0,
}

// ============================================================================
// Reducer
// ============================================================================

function exampleReducer(state: ExampleState, action: ExampleAction): ExampleState {
  switch (action.type) {
    case "SET_LOADING":
      return { ...state, isLoading: action.payload }
    case "SET_DATA":
      return { ...state, data: action.payload, error: null }
    case "SET_ERROR":
      return { ...state, error: action.payload, isLoading: false }
    case "INCREMENT_COUNTER":
      return { ...state, counter: state.counter + 1 }
    case "DECREMENT_COUNTER":
      return { ...state, counter: state.counter - 1 }
    case "RESET_COUNTER":
      return { ...state, counter: 0 }
    default:
      return state
  }
}

// ============================================================================
// Context Creation
// ============================================================================

const ExampleContext = createContext<ExampleContextType | undefined>(undefined)

// ============================================================================
// Provider Component
// ============================================================================

interface ExampleProviderProps {
  children: ReactNode
}

export function ExampleProvider({ children }: ExampleProviderProps) {
  const [state, dispatch] = useReducer(exampleReducer, initialState)

  // ============================================================================
  // Actions
  // ============================================================================

  const actions = {
    setLoading: (loading: boolean) => {
      dispatch({ type: "SET_LOADING", payload: loading })
    },

    setData: (data: string[]) => {
      dispatch({ type: "SET_DATA", payload: data })
    },

    setError: (error: string | null) => {
      dispatch({ type: "SET_ERROR", payload: error })
    },

    incrementCounter: () => {
      dispatch({ type: "INCREMENT_COUNTER" })
    },

    decrementCounter: () => {
      dispatch({ type: "DECREMENT_COUNTER" })
    },

    resetCounter: () => {
      dispatch({ type: "RESET_COUNTER" })
    },

    fetchData: async () => {
      try {
        dispatch({ type: "SET_LOADING", payload: true })
        dispatch({ type: "SET_ERROR", payload: null })

        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000))
        const mockData = ["Item 1", "Item 2", "Item 3"]

        dispatch({ type: "SET_DATA", payload: mockData })
      } catch {
        dispatch({ type: "SET_ERROR", payload: "Failed to fetch data" })
      }
    },
  }

  const value: ExampleContextType = {
    state,
    actions,
  }

  return <ExampleContext.Provider value={value}>{children}</ExampleContext.Provider>
}

// ============================================================================
// Custom Hook
// ============================================================================

export function useExample() {
  const context = useContext(ExampleContext)
  if (context === undefined) {
    throw new Error("useExample must be used within an ExampleProvider")
  }
  return context
}

// ============================================================================
// Export Types for External Use
// ============================================================================

// Types are already exported above with the interface declarations
