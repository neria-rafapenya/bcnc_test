import { describe, expect, it } from 'vitest'
import type { LookupResponse, TopPodcastsResponse } from './dtos'
import { mapPodcastDetail, mapTopPodcasts } from './mappers'

describe('mappers', () => {
  it('convierte el listado de iTunes al modelo Podcast', () => {
    const response: TopPodcastsResponse = {
      feed: {
        entry: [
          {
            id: { attributes: { 'im:id': '1' } },
            'im:name': { label: 'Song Exploder' },
            'im:artist': { label: 'Hrishikesh Hirway' },
            'im:image': [{ label: 'small.jpg' }, { label: 'big.jpg' }],
            summary: { label: 'A podcast about music' },
          },
        ],
      },
    }

    expect(mapTopPodcasts(response)).toEqual([
      {
        id: '1',
        title: 'Song Exploder',
        author: 'Hrishikesh Hirway',
        image: 'big.jpg',
        description: 'A podcast about music',
      },
    ])
  })

  it('separa el podcast de sus episodios en la respuesta de lookup', () => {
    const response: LookupResponse = {
      results: [
        {
          wrapperType: 'track',
          collectionName: 'Song Exploder',
          artistName: 'Hrishikesh Hirway',
          artworkUrl600: 'image.jpg',
          trackCount: 250,
        },
        {
          wrapperType: 'podcastEpisode',
          trackId: 99,
          trackName: 'Episode 1',
          releaseDate: '2024-01-01T00:00:00Z',
          trackTimeMillis: 60000,
          description: '<p>Hello</p>',
          episodeUrl: 'audio.mp3',
        },
      ],
    }

    const detail = mapPodcastDetail('1', response, 'desc')

    expect(detail.podcast.title).toBe('Song Exploder')
    expect(detail.podcast.description).toBe('desc')
    expect(detail.episodeCount).toBe(250)
    expect(detail.episodes).toHaveLength(1)
    expect(detail.episodes[0].id).toBe('99')
  })
})
