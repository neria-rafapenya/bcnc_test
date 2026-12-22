import { describe, expect, it } from 'vitest'
import type { PodcastDetail } from '../domain/Podcast'
import type { PodcastRepository } from '../domain/PodcastRepository'
import { getPodcastDetail } from './getPodcastDetail'

// Gracias al puerto, el caso de uso se prueba con un repositorio falso, sin red
const fakeRepository: PodcastRepository = {
  getTopPodcasts: () =>
    Promise.resolve([
      { id: '1', title: 'Song Exploder', author: 'Hrishikesh', image: '', description: 'desc' },
    ]),
  getPodcastDetail: (podcastId): Promise<PodcastDetail> =>
    Promise.resolve({
      podcast: {
        id: podcastId,
        title: 'Song Exploder',
        author: 'Hrishikesh',
        image: '',
        description: '',
      },
      episodeCount: 0,
      episodes: [],
    }),
}

describe('getPodcastDetail', () => {
  it('completa la descripción con la del listado', async () => {
    const detail = await getPodcastDetail(fakeRepository, '1')
    expect(detail.podcast.description).toBe('desc')
  })
})
