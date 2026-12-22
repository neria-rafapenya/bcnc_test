import { getTopPodcasts } from '../services/podcastService'
import { useAsyncData } from './useAsyncData'

export function useTopPodcasts() {
  return useAsyncData(getTopPodcasts)
}
