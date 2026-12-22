import { useCallback } from 'react'
import { getPodcastDetail } from '../services/podcastService'
import { useAsyncData } from './useAsyncData'

export function usePodcastDetail(podcastId: string) {
  const loader = useCallback(() => getPodcastDetail(podcastId), [podcastId])
  return useAsyncData(loader)
}
