import { Link } from 'react-router-dom'
import type { Podcast } from '../../domain/Podcast'
import './PodcastSidebar.css'

export function PodcastSidebar({ podcast }: { podcast: Podcast }) {
  const podcastUrl = `/podcast/${podcast.id}`

  return (
    <aside className="sidebar">
      <Link to={podcastUrl} className="sidebar__image-link">
        <img className="sidebar__image" src={podcast.image} alt={podcast.title} />
      </Link>
      <div className="sidebar__section">
        <Link to={podcastUrl} className="sidebar__title">
          {podcast.title}
        </Link>
        <Link to={podcastUrl} className="sidebar__author">
          by {podcast.author}
        </Link>
      </div>
      <div className="sidebar__section">
        <h3 className="sidebar__label">Description:</h3>
        <p className="sidebar__description">{podcast.description}</p>
      </div>
    </aside>
  )
}
