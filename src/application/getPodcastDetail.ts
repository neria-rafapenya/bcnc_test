import type { PodcastDetail } from '../domain/Podcast'
import type { PodcastRepository } from '../domain/PodcastRepository'

/**
 * El detalle de iTunes no trae la descripción del podcast,
 * así que la completamos con la del listado.
 */
export async function getPodcastDetail(
  repository: PodcastRepository,
  podcastId: string,
): Promise<PodcastDetail> {
  const [detail, podcasts] = await Promise.all([
    repository.getPodcastDetail(podcastId),
    repository.getTopPodcasts(),
  ])
  const description =
    podcasts.find((podcast) => podcast.id === podcastId)?.description ?? detail.podcast.description

  return { ...detail, podcast: { ...detail.podcast, description } }
}
