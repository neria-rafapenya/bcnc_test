import type { PodcastRepository } from '../../domain/PodcastRepository'
import type { LookupResponse, TopPodcastsResponse } from './dtos'
import { mapPodcastDetail, mapTopPodcasts } from './itunesMappers'

// '/itunes' lo redirige el proxy de Vite a https://itunes.apple.com (ver vite.config.ts)
const API_URL = '/itunes'

async function fetchJson<T>(path: string): Promise<T> {
  const response = await fetch(API_URL + path)
  if (!response.ok) throw new Error(`Error ${response.status} al pedir ${path}`)
  return (await response.json()) as T
}

/** Adaptador: implementa el puerto PodcastRepository usando la API de iTunes. */
export function createItunesPodcastRepository(): PodcastRepository {
  return {
    async getTopPodcasts() {
      const response = await fetchJson<TopPodcastsResponse>(
        '/us/rss/toppodcasts/limit=100/genre=1310/json',
      )
      return mapTopPodcasts(response)
    },

    async getPodcastDetail(podcastId) {
      const response = await fetchJson<LookupResponse>(
        `/lookup?id=${podcastId}&media=podcast&entity=podcastEpisode&limit=20`,
      )
      return mapPodcastDetail(podcastId, response)
    },
  }
}
