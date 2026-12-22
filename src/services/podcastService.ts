import type { Podcast, PodcastDetail } from '../types/podcast'
import { withCache } from './cache'
import type { LookupResponse, TopPodcastsResponse } from './dtos'
import { mapPodcastDetail, mapTopPodcasts } from './mappers'

const PROXY_URL = 'https://api.allorigins.win/raw?url='
const TOP_PODCASTS_URL = 'https://itunes.apple.com/us/rss/toppodcasts/limit=100/genre=1310/json'
const lookupUrl = (podcastId: string) =>
  `https://itunes.apple.com/lookup?id=${podcastId}&media=podcast&entity=podcastEpisode&limit=20`

async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(PROXY_URL + encodeURIComponent(url))
  if (!response.ok) throw new Error(`Error ${response.status} al pedir ${url}`)
  return (await response.json()) as T
}

export function getTopPodcasts(): Promise<Podcast[]> {
  return withCache('podcasts', async () =>
    mapTopPodcasts(await fetchJson<TopPodcastsResponse>(TOP_PODCASTS_URL)),
  )
}

export function getPodcastDetail(podcastId: string): Promise<PodcastDetail> {
  return withCache(`podcast-${podcastId}`, async () => {
    // La API de lookup no trae la descripción: la tomamos del listado (ya cacheado)
    const [lookup, podcasts] = await Promise.all([
      fetchJson<LookupResponse>(lookupUrl(podcastId)),
      getTopPodcasts(),
    ])
    const description = podcasts.find((podcast) => podcast.id === podcastId)?.description ?? ''
    return mapPodcastDetail(podcastId, lookup, description)
  })
}
