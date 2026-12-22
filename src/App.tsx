import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { LoadingProvider } from './context/LoadingProvider'
import { EpisodePage } from './pages/EpisodePage'
import { HomePage } from './pages/HomePage'
import { PodcastPage } from './pages/PodcastPage'

export function App() {
  return (
    <LoadingProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/podcast/:podcastId" element={<PodcastPage />} />
            <Route path="/podcast/:podcastId/episode/:episodeId" element={<EpisodePage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </LoadingProvider>
  )
}
