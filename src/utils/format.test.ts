import { describe, expect, it } from 'vitest'
import { formatDuration } from './format'

describe('formatDuration', () => {
  it('formatea minutos y segundos', () => {
    expect(formatDuration(65_000)).toBe('1:05')
  })

  it('añade las horas cuando las hay', () => {
    expect(formatDuration(3_725_000)).toBe('1:02:05')
  })

  it('muestra un guion si no hay duración', () => {
    expect(formatDuration(null)).toBe('-')
  })
})
