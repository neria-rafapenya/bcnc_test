import { Link } from 'react-router-dom'
import type { Episode } from '../../domain/Podcast'
import { formatDate, formatDuration } from '../utils/format'
import './EpisodeList.css'

interface EpisodeListProps {
  podcastId: string
  episodeCount: number
  episodes: Episode[]
}

export function EpisodeList({ podcastId, episodeCount, episodes }: EpisodeListProps) {
  return (
    <section className="episodes">
      <h2 className="episodes__count card">Episodes: {episodeCount}</h2>
      <div className="card">
        <table className="episodes__table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Date</th>
              <th>Duration</th>
            </tr>
          </thead>
          <tbody>
            {episodes.map((episode) => (
              <tr key={episode.id}>
                <td>
                  <Link to={`/podcast/${podcastId}/episode/${episode.id}`}>{episode.title}</Link>
                </td>
                <td>{formatDate(episode.date)}</td>
                <td className="episodes__duration">{formatDuration(episode.durationMs)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
