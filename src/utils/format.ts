export function formatDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString('es-ES')
}

export function formatDuration(durationMs: number | null): string {
  if (durationMs === null) return '-'

  const totalSeconds = Math.floor(durationMs / 1000)
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60
  const pad = (value: number) => String(value).padStart(2, '0')

  return hours > 0 ? `${hours}:${pad(minutes)}:${pad(seconds)}` : `${minutes}:${pad(seconds)}`
}
