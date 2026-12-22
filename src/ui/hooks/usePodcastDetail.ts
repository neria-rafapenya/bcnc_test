import { useCallback } from 'react'
import { podcastUseCases } from '../../dependencies'
import { useAsyncData } from './useAsyncData'

export function usePodcastDetail(podcastId: string) {
  const loader = useCallback(() => podcastUseCases.getPodcastDetail(podcastId), [podcastId])
  return useAsyncData(loader)
}
