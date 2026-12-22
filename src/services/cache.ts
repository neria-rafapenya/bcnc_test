const ONE_DAY_MS = 24 * 60 * 60 * 1000

interface CacheEntry<T> {
  timestamp: number
  data: T
}

export function getCached<T>(key: string, maxAgeMs = ONE_DAY_MS): T | null {
  const raw = localStorage.getItem(key)
  if (!raw) return null

  try {
    const entry = JSON.parse(raw) as CacheEntry<T>
    const isFresh = Date.now() - entry.timestamp < maxAgeMs
    return isFresh ? entry.data : null
  } catch {
    return null
  }
}

export function setCached<T>(key: string, data: T): void {
  const entry: CacheEntry<T> = { timestamp: Date.now(), data }
  try {
    localStorage.setItem(key, JSON.stringify(entry))
  } catch (error) {
    // Si localStorage está lleno la app sigue funcionando, solo sin caché
    console.error(error)
  }
}

// Peticiones en curso: si dos componentes piden lo mismo a la vez, solo sale una
const pending = new Map<string, Promise<unknown>>()

/** Devuelve el dato cacheado si tiene menos de un día; si no, lo pide y lo guarda. */
export function withCache<T>(key: string, fetcher: () => Promise<T>): Promise<T> {
  const cached = getCached<T>(key)
  if (cached !== null) return Promise.resolve(cached)

  const inFlight = pending.get(key)
  if (inFlight) return inFlight as Promise<T>

  const request = fetcher()
    .then((data) => {
      setCached(key, data)
      return data
    })
    .finally(() => pending.delete(key))

  pending.set(key, request)
  return request
}
