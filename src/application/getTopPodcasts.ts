import type { Podcast } from '../domain/Podcast'
import type { PodcastRepository } from '../domain/PodcastRepository'

export function getTopPodcasts(repository: PodcastRepository): Promise<Podcast[]> {
  return repository.getTopPodcasts()
}
