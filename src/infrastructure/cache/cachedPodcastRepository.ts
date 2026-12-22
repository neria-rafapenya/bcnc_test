import type { PodcastRepository } from '../../domain/PodcastRepository'
import { withCache } from './localStorageCache'

/**
 * Decorador: envuelve cualquier PodcastRepository y le añade la caché de un día.
 * Ni el repositorio de iTunes ni los casos de uso saben que existe.
 */
export function createCachedPodcastRepository(repository: PodcastRepository): PodcastRepository {
  return {
    getTopPodcasts: () => withCache('podcasts', () => repository.getTopPodcasts()),
    getPodcastDetail: (podcastId) =>
      withCache(`podcast-${podcastId}`, () => repository.getPodcastDetail(podcastId)),
  }
}
