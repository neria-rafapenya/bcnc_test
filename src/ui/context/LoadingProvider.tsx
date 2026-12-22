import { useMemo, useState, type ReactNode } from 'react'
import { LoadingContext } from './LoadingContext'

export function LoadingProvider({ children }: { children: ReactNode }) {
  const [isLoading, setLoading] = useState(false)
  const value = useMemo(() => ({ isLoading, setLoading }), [isLoading])

  return <LoadingContext value={value}>{children}</LoadingContext>
}
