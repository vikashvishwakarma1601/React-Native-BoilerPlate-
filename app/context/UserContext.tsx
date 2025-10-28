import { createContext, ReactNode, useContext, useState } from "react"

// ============================================================================
// Context Types
// ============================================================================

export interface UserState {
  isLoggedIn: boolean
  user: {
    id: string
    name: string
    email: string
  } | null
}

export interface UserContextType {
  state: UserState
  actions: {
    login: (user: { id: string; name: string; email: string }) => void
    logout: () => void
    updateUser: (updates: Partial<UserState["user"]>) => void
  }
}

// ============================================================================
// Initial State
// ============================================================================

const initialState: UserState = {
  isLoggedIn: false,
  user: null,
}

// ============================================================================
// Context Creation
// ============================================================================

const UserContext = createContext<UserContextType | undefined>(undefined)

// ============================================================================
// Provider Component
// ============================================================================

interface UserProviderProps {
  children: ReactNode
}

export function UserProvider({ children }: UserProviderProps) {
  const [state, setState] = useState<UserState>(initialState)

  // ============================================================================
  // Actions
  // ============================================================================

  const actions = {
    login: (user: { id: string; name: string; email: string }) => {
      setState({
        isLoggedIn: true,
        user,
      })
    },

    logout: () => {
      setState(initialState)
    },

    updateUser: (updates: Partial<UserState["user"]>) => {
      if (state.user) {
        setState({
          ...state,
          user: { ...state.user, ...updates },
        })
      }
    },
  }

  const value: UserContextType = {
    state,
    actions,
  }

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>
}

// ============================================================================
// Custom Hook
// ============================================================================

export function useUser() {
  const context = useContext(UserContext)
  if (context === undefined) {
    throw new Error("useUser must be used within a UserProvider")
  }
  return context
}

// ============================================================================
// Export Types for External Use
// ============================================================================

// Types are already exported above with the interface declarations
