import { useState } from 'react'
import VideoGrid from './components/VideoGrid'
import VideoPlayer from './components/VideoPlayer'
import { videos } from './data/videos'

function App() {
  const [selectedVideo, setSelectedVideo] = useState<typeof videos[0] | null>(null)

  return (
    <div className="app">
      <div className="content">
          {selectedVideo ? (
            <VideoPlayer
              video={selectedVideo}
              onBack={() => setSelectedVideo(null)}
              relatedVideos={videos.filter(v => v.id !== selectedVideo.id)}
              onRelatedVideoClick={setSelectedVideo}
            />
          ) : (
          <VideoGrid
            videos={videos}
            onVideoClick={setSelectedVideo}
          />
        )}
      </div>
    </div>
  )
}

export default App
