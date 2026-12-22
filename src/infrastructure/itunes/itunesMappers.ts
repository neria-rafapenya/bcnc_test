import type { Episode, Podcast, PodcastDetail } from '../../domain/Podcast'
import type {
  LookupEpisodeResult,
  LookupPodcastResult,
  LookupResponse,
  TopPodcastsResponse,
} from './dtos'

export function mapTopPodcasts(response: TopPodcastsResponse): Podcast[] {
  return response.feed.entry.map((entry) => ({
    id: entry.id.attributes['im:id'],
    title: entry['im:name'].label,
    author: entry['im:artist'].label,
    image: entry['im:image'].at(-1)?.label ?? '',
    description: entry.summary?.label ?? '',
  }))
}

function mapEpisode(result: LookupEpisodeResult): Episode {
  return {
    id: String(result.trackId),
    title: result.trackName,
    date: result.releaseDate,
    durationMs: result.trackTimeMillis ?? null,
    description: result.description ?? '',
    audioUrl: result.episodeUrl,
  }
}

export function mapPodcastDetail(podcastId: string, response: LookupResponse): PodcastDetail {
  const podcast = response.results.find(
    (result): result is LookupPodcastResult => result.wrapperType === 'track',
  )
  const episodes = response.results.filter(
    (result): result is LookupEpisodeResult => result.wrapperType === 'podcastEpisode',
  )

  return {
    podcast: {
      id: podcastId,
      title: podcast?.collectionName ?? '',
      author: podcast?.artistName ?? '',
      image: podcast?.artworkUrl600 ?? '',
      description: '', // no viene en la respuesta de lookup
    },
    episodeCount: podcast?.trackCount ?? episodes.length,
    episodes: episodes.map(mapEpisode),
  }
}
