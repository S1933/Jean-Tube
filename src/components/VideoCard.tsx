import './VideoCard.css'

interface VideoCardProps {
  video: {
    id: number
    title: string
    thumbnail: string | null
    duration: string
  }
  onClick: () => void
}

export default function VideoCard({ video, onClick }: VideoCardProps) {
  return (
    <div className="video-card" onClick={onClick}>
      <div className="thumbnail-container">
        <img
          src={video.thumbnail ? `/thumbnails/${video.thumbnail}` : 'https://picsum.photos/320/180'}
          alt={video.title}
          className="thumbnail"
        />
        <span className="duration">{video.duration}</span>
      </div>
      <div className="video-info">
        <div className="video-details">
          <h3 className="video-title">{video.title}</h3>
          <p className="video-stats">
            Durée: {video.duration}
          </p>
        </div>
      </div>
    </div>
  )
}
