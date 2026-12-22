import type { Podcast, PodcastDetail } from './Podcast'

/**
 * Puerto de salida: lo que la aplicación necesita de una fuente de podcasts.
 * El dominio no sabe si detrás hay iTunes, otra API o datos falsos en un test.
 */
export interface PodcastRepository {
  getTopPodcasts(): Promise<Podcast[]>
  getPodcastDetail(podcastId: string): Promise<PodcastDetail>
}
