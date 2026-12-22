import { useParams } from 'react-router-dom'
import { EpisodeList } from '../components/EpisodeList'
import { PodcastSidebar } from '../components/PodcastSidebar'
import { usePodcastDetail } from '../hooks/usePodcastDetail'

export function PodcastPage() {
  const { podcastId = '' } = useParams()
  const detail = usePodcastDetail(podcastId)

  if (!detail) return null

  return (
    <div className="detail-layout">
      <PodcastSidebar podcast={detail.podcast} />
      <EpisodeList
        podcastId={podcastId}
        episodeCount={detail.episodeCount}
        episodes={detail.episodes}
      />
    </div>
  )
}
