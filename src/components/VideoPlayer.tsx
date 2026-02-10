import { useState, useRef, useEffect } from 'react'
import { Play, Pause, Volume2, VolumeX, Maximize, Settings, SkipBack, SkipForward, ThumbsUp, ThumbsDown, Share, Download, MoreVertical } from 'lucide-react'
import VideoCard from './VideoCard'
import './VideoPlayer.css'

interface Video {
  id: number
  title: string
  filename: string
  thumbnail: string
  views: string
  duration: string
  channel: string
  avatar: string
}

interface VideoPlayerProps {
  video: Video
  onBack: () => void
  relatedVideos: Video[]
  onRelatedVideoClick: (video: Video) => void
}

export default function VideoPlayer({ video, onBack, relatedVideos, onRelatedVideoClick }: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolume] = useState(80)
  const [isMuted, setIsMuted] = useState(false)
  const [progress, setProgress] = useState(0)
  const [showControls, setShowControls] = useState(true)
  const [isLiked, setIsLiked] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const controlsTimeout = useRef<ReturnType<typeof setTimeout>>()

  // Scroll to video player when video changes
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [video.id])

  // Reset state and play new video when video changes
  useEffect(() => {
    const videoElement = videoRef.current
    if (!videoElement) return

    // Reset state
    setIsPlaying(false)
    setProgress(0)

    // Load and play the new video
    videoElement.load()

    // Try to play the video (handle mobile autoplay restrictions)
    const playPromise = videoElement.play()
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true)
        })
        .catch((error) => {
          console.log('Autoplay prevented:', error)
          setIsPlaying(false)
        })
    }
  }, [video.id])

  useEffect(() => {
    const videoElement = videoRef.current
    if (!videoElement) return

    const updateProgress = () => {
      setProgress((videoElement.currentTime / videoElement.duration) * 100)
    }

    const handleEnded = () => {
      setIsPlaying(false)
      // Return to home page when video ends
      onBack()
    }

    const handlePlay = () => {
      setIsPlaying(true)
    }

    const handlePause = () => {
      setIsPlaying(false)
    }

    videoElement.addEventListener('timeupdate', updateProgress)
    videoElement.addEventListener('ended', handleEnded)
    videoElement.addEventListener('play', handlePlay)
    videoElement.addEventListener('pause', handlePause)

    return () => {
      videoElement.removeEventListener('timeupdate', updateProgress)
      videoElement.removeEventListener('ended', handleEnded)
      videoElement.removeEventListener('play', handlePlay)
      videoElement.removeEventListener('pause', handlePause)
    }
  }, [])

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause()
      } else {
        videoRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted
      setIsMuted(!isMuted)
    }
  }

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value)
    setVolume(value)
    if (videoRef.current) {
      videoRef.current.volume = value / 100
    }
    if (value === 0) {
      setIsMuted(true)
    } else if (isMuted) {
      setIsMuted(false)
      videoRef.current!.muted = false
    }
  }

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (videoRef.current) {
      const rect = e.currentTarget.getBoundingClientRect()
      const percent = (e.clientX - rect.left) / rect.width
      videoRef.current.currentTime = percent * videoRef.current.duration
    }
  }

  const toggleFullscreen = () => {
    if (containerRef.current) {
      if (document.fullscreenElement) {
        document.exitFullscreen()
      } else {
        containerRef.current.requestFullscreen()
      }
    }
  }

  const skip = (seconds: number) => {
    if (videoRef.current) {
      videoRef.current.currentTime += seconds
    }
  }

  const handleMouseMove = () => {
    setShowControls(true)
    if (controlsTimeout.current) {
      clearTimeout(controlsTimeout.current)
    }
    controlsTimeout.current = setTimeout(() => {
      if (isPlaying) {
        setShowControls(false)
      }
    }, 3000)
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="video-player-page">
      <div
        className="video-player-container"
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => isPlaying && setShowControls(false)}
      >
        <button className="back-btn" onClick={onBack}>
          ← Retour
        </button>

        <div className="video-wrapper">
          <video
            ref={videoRef}
            className="video-element"
            poster={video.thumbnail ? `/thumbnails/${video.thumbnail}` : undefined}
            onClick={togglePlay}
            autoPlay
          >
            <source src={`/Videos/${video.filename}`} type="video/mp4" />
          </video>

          <div className={`video-controls ${showControls ? 'visible' : ''}`}>
            <div className="progress-bar" onClick={handleProgressClick}>
              <div className="progress-fill" style={{ width: `${progress}%` }} />
            </div>

            <div className="controls-row">
              <div className="controls-left">
                <button className="control-btn" onClick={() => skip(-10)}>
                  <SkipBack size={24} />
                </button>
                <button className="control-btn play-btn" onClick={togglePlay}>
                  {isPlaying ? <Pause size={28} /> : <Play size={28} />}
                </button>
                <button className="control-btn" onClick={() => skip(10)}>
                  <SkipForward size={24} />
                </button>
                <div className="volume-control">
                  <button className="control-btn" onClick={toggleMute}>
                    {isMuted || volume === 0 ? <VolumeX size={24} /> : <Volume2 size={24} />}
                  </button>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={isMuted ? 0 : volume}
                    onChange={handleVolumeChange}
                    className="volume-slider"
                  />
                </div>
                <span className="time-display">
                  {formatTime((videoRef.current?.currentTime || 0))} / {video.duration}
                </span>
              </div>

              <div className="controls-right">
                <button className="control-btn">
                  <Settings size={24} />
                </button>
                <button className="control-btn" onClick={toggleFullscreen}>
                  <Maximize size={24} />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="video-details-page">
          <h1 className="video-title-page">{video.title}</h1>
          <div className="video-meta">
            <span className="duration">Durée: {video.duration}</span>
          </div>

          <div className="action-buttons">
            <button
              className={`action-btn ${isLiked ? 'active' : ''}`}
              onClick={() => setIsLiked(!isLiked)}
            >
              <ThumbsUp size={20} />
              <span>J'aime</span>
            </button>
            <button className="action-btn">
              <ThumbsDown size={20} />
              <span>Je n'aime pas</span>
            </button>
            <button className="action-btn">
              <Share size={20} />
              <span>Partager</span>
            </button>
            <button className="action-btn">
              <Download size={20} />
              <span>Télécharger</span>
            </button>
            <button className="action-btn">
              <MoreVertical size={20} />
            </button>
          </div>

          <div className="video-description">
            <p>{video.title}</p>
          </div>
        </div>
      </div>

      <div className="related-videos">
        <h2 className="related-title">Vidéos suggérées</h2>
        <div className="related-list">
          {relatedVideos.map((relatedVideo) => (
            <VideoCard
              key={relatedVideo.id}
              video={relatedVideo}
              onClick={() => onRelatedVideoClick(relatedVideo)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
