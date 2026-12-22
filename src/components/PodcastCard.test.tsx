import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { PodcastCard } from './PodcastCard'

describe('PodcastCard', () => {
  it('muestra título y autor y enlaza al detalle', () => {
    const podcast = {
      id: '42',
      title: 'Song Exploder',
      author: 'Hrishikesh',
      image: 'img.jpg',
      description: '',
    }

    render(
      <MemoryRouter>
        <ul>
          <PodcastCard podcast={podcast} />
        </ul>
      </MemoryRouter>,
    )

    expect(screen.getByText('Song Exploder')).toBeInTheDocument()
    expect(screen.getByText('Author: Hrishikesh')).toBeInTheDocument()
    expect(screen.getByRole('link')).toHaveAttribute('href', '/podcast/42')
  })
})
