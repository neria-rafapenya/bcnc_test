// Formato de las respuestas de la API de iTunes (solo los campos que usamos)

interface Label {
  label: string
}

export interface TopPodcastsResponse {
  feed: {
    entry: {
      id: { attributes: { 'im:id': string } }
      'im:name': Label
      'im:artist': Label
      'im:image': Label[]
      summary?: Label
    }[]
  }
}

export interface LookupPodcastResult {
  wrapperType: 'track'
  collectionName: string
  artistName: string
  artworkUrl600: string
  trackCount: number
}

export interface LookupEpisodeResult {
  wrapperType: 'podcastEpisode'
  trackId: number
  trackName: string
  releaseDate: string
  trackTimeMillis?: number
  description?: string
  episodeUrl: string
}

export interface LookupResponse {
  results: (LookupPodcastResult | LookupEpisodeResult)[]
}
