import { useMemo, useState } from 'react'
import { PodcastCard } from '../components/PodcastCard'
import { useTopPodcasts } from '../hooks/useTopPodcasts'
import { filterPodcasts } from '../../application/filterPodcasts'
import './HomePage.css'

export function HomePage() {
  const podcasts = useTopPodcasts()
  const [query, setQuery] = useState('')
  const filtered = useMemo(() => filterPodcasts(podcasts ?? [], query), [podcasts, query])

  if (!podcasts) return null

  return (
    <>
      <div className="home__filter">
        <span className="home__count">{filtered.length}</span>
        <input
          className="home__input"
          type="search"
          placeholder="Filter podcasts..."
          aria-label="Filter podcasts"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>
      <ul className="home__grid">
        {filtered.map((podcast) => (
          <PodcastCard key={podcast.id} podcast={podcast} />
        ))}
      </ul>
    </>
  )
}
