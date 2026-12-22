import { useParams } from 'react-router-dom'
import { PodcastSidebar } from '../components/PodcastSidebar'
import { usePodcastDetail } from '../hooks/usePodcastDetail'
import './EpisodePage.css'

export function EpisodePage() {
  const { podcastId = '', episodeId = '' } = useParams()
  const detail = usePodcastDetail(podcastId)
  const episode = detail?.episodes.find((item) => item.id === episodeId)

  if (!detail || !episode) return null

  return (
    <div className="detail-layout">
      <PodcastSidebar podcast={detail.podcast} />
      <article className="episode card">
        <h2 className="episode__title">{episode.title}</h2>
        {/* La descripción puede traer HTML y el enunciado pide mostrarlo interpretado */}
        <div
          className="episode__description"
          dangerouslySetInnerHTML={{ __html: episode.description }}
        />
        <audio className="episode__audio" src={episode.audioUrl} controls />
      </article>
    </div>
  )
}
