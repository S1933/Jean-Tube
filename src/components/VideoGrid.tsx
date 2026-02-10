import VideoCard from './VideoCard'
import './VideoGrid.css'

interface VideoGridProps {
  videos: Array<{
    id: number
    title: string
    thumbnail: string
    views: string
    duration: string
    channel: string
    avatar: string
  }>
  onVideoClick: (video: typeof videos[0]) => void
}

export default function VideoGrid({ videos, onVideoClick }: VideoGridProps) {
  return (
    <div className="video-grid">
      {videos.map((video) => (
        <VideoCard
          key={video.id}
          video={video}
          onClick={() => onVideoClick(video)}
        />
      ))}
    </div>
  )
}
