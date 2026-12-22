import type { Podcast } from '../domain/Podcast'

export function filterPodcasts(podcasts: Podcast[], query: string): Podcast[] {
  const text = query.trim().toLowerCase()
  if (!text) return podcasts

  return podcasts.filter(
    (podcast) =>
      podcast.title.toLowerCase().includes(text) || podcast.author.toLowerCase().includes(text),
  )
}
