import { podcastUseCases } from '../../dependencies'
import { useAsyncData } from './useAsyncData'

export function useTopPodcasts() {
  return useAsyncData(podcastUseCases.getTopPodcasts)
}
