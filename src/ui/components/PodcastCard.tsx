import { Link } from 'react-router-dom'
import type { Podcast } from '../../domain/Podcast'
import './PodcastCard.css'

export function PodcastCard({ podcast }: { podcast: Podcast }) {
  return (
    <li>
      <Link to={`/podcast/${podcast.id}`} className="podcast-card">
        <img className="podcast-card__image" src={podcast.image} alt={podcast.title} />
        <h2 className="podcast-card__title">{podcast.title}</h2>
        <p className="podcast-card__author">Author: {podcast.author}</p>
      </Link>
    </li>
  )
}
