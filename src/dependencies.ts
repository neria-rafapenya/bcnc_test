import { getPodcastDetail } from './application/getPodcastDetail'
import { getTopPodcasts } from './application/getTopPodcasts'
import { createCachedPodcastRepository } from './infrastructure/cache/cachedPodcastRepository'
import { createItunesPodcastRepository } from './infrastructure/itunes/itunesPodcastRepository'

// Composition root: el único sitio donde se decide qué adaptador se usa
const podcastRepository = createCachedPodcastRepository(createItunesPodcastRepository())

export const podcastUseCases = {
  getTopPodcasts: () => getTopPodcasts(podcastRepository),
  getPodcastDetail: (podcastId: string) => getPodcastDetail(podcastRepository, podcastId),
}
