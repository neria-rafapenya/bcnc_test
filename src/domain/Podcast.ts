export interface Podcast {
  id: string
  title: string
  author: string
  image: string
  description: string
}

export interface Episode {
  id: string
  title: string
  date: string
  durationMs: number | null
  description: string
  audioUrl: string
}

export interface PodcastDetail {
  podcast: Podcast
  episodeCount: number
  episodes: Episode[]
}
