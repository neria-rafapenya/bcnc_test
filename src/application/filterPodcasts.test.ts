import { describe, expect, it } from 'vitest'
import type { Podcast } from '../domain/Podcast'
import { filterPodcasts } from './filterPodcasts'

const podcast = (title: string, author: string): Podcast => ({
  id: title,
  title,
  author,
  image: '',
  description: '',
})

const podcasts = [podcast('Song Exploder', 'Hrishikesh'), podcast('Broken Record', 'Rick Rubin')]

describe('filterPodcasts', () => {
  it('filtra por título sin distinguir mayúsculas', () => {
    expect(filterPodcasts(podcasts, 'song')).toEqual([podcasts[0]])
  })

  it('filtra por autor', () => {
    expect(filterPodcasts(podcasts, 'rubin')).toEqual([podcasts[1]])
  })

  it('devuelve todos si el filtro está vacío', () => {
    expect(filterPodcasts(podcasts, '  ')).toEqual(podcasts)
  })
})
