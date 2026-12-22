import { createContext } from 'react'

export interface LoadingContextValue {
  isLoading: boolean
  setLoading: (isLoading: boolean) => void
}

export const LoadingContext = createContext<LoadingContextValue | null>(null)
