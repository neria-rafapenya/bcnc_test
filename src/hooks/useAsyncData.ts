import { useEffect, useState } from 'react'
import { useLoading } from './useLoading'

/**
 * Ejecuta una carga asíncrona, devuelve el resultado y avisa al LoadingContext
 * para que la cabecera muestre el indicador mientras dura.
 * `loader` debe ser estable (useCallback): cuando cambia, se vuelve a cargar.
 */
export function useAsyncData<T>(loader: () => Promise<T>): T | null {
  const [state, setState] = useState<{ loader: () => Promise<T>; data: T } | null>(null)
  const { setLoading } = useLoading()

  useEffect(() => {
    let active = true
    setLoading(true)

    loader()
      .then((data) => {
        if (active) setState({ loader, data })
      })
      .catch((error: unknown) => console.error(error))
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
      setLoading(false)
    }
  }, [loader, setLoading])

  // Solo devolvemos datos de la carga actual, nunca los de una ruta anterior
  return state?.loader === loader ? state.data : null
}
