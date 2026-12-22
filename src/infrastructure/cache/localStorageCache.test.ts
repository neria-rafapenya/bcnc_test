import { afterEach, describe, expect, it, vi } from 'vitest'
import { getCached, setCached, withCache } from './localStorageCache'

const ONE_DAY_MS = 24 * 60 * 60 * 1000

describe('cache', () => {
  afterEach(() => vi.useRealTimers())

  it('devuelve el dato guardado si tiene menos de un día', () => {
    setCached('key', { value: 1 })
    expect(getCached('key')).toEqual({ value: 1 })
  })

  it('devuelve null si el dato ha caducado', () => {
    vi.useFakeTimers()
    setCached('key', 'data')
    vi.advanceTimersByTime(ONE_DAY_MS + 1)
    expect(getCached('key')).toBeNull()
  })

  it('withCache solo llama al servicio la primera vez', async () => {
    const fetcher = vi.fn().mockResolvedValue('data')

    await withCache('key', fetcher)
    const result = await withCache('key', fetcher)

    expect(result).toBe('data')
    expect(fetcher).toHaveBeenCalledTimes(1)
  })

  it('no duplica peticiones simultáneas a la misma clave', async () => {
    const fetcher = vi.fn().mockResolvedValue('data')

    await Promise.all([withCache('key', fetcher), withCache('key', fetcher)])

    expect(fetcher).toHaveBeenCalledTimes(1)
  })
})
