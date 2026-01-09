import { useState, useRef, useEffect } from 'react'
import './VideoFrameExtractionView.css'

function VideoFrameExtractionView({ project, dataset, videoFile, onComplete }) {
  const [videoUrl, setVideoUrl] = useState(null)
  const [videoDuration, setVideoDuration] = useState(0)
  const [currentTime, setCurrentTime] = useState(0)
  const [frames, setFrames] = useState([])
  const [extractionMode, setExtractionMode] = useState('manual') // 'manual' or 'interval'
  const [intervalSeconds, setIntervalSeconds] = useState(1)
  const [selectedFrames, setSelectedFrames] = useState([])
  const videoRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    if (videoFile) {
      const url = URL.createObjectURL(videoFile)
      setVideoUrl(url)
      return () => URL.revokeObjectURL(url)
    }
  }, [videoFile])

  const handleVideoLoaded = () => {
    if (videoRef.current) {
      setVideoDuration(videoRef.current.duration)
    }
  }

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime)
    }
  }

  const captureFrame = (timestamp) => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current
      const canvas = canvasRef.current
      const ctx = canvas.getContext('2d')
      
      video.currentTime = timestamp
      
      video.addEventListener('seeked', function onSeeked() {
        canvas.width = video.videoWidth
        canvas.height = video.videoHeight
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height)
        
        const frameData = canvas.toDataURL('image/png')
        const frame = {
          id: Date.now() + Math.random(),
          timestamp,
          imageData: frameData,
          selected: true,
        }
        setFrames([...frames, frame])
        setSelectedFrames([...selectedFrames, frame.id])
        video.removeEventListener('seeked', onSeeked)
      }, { once: true })
    }
  }

  const handleCaptureCurrentFrame = () => {
    captureFrame(currentTime)
  }

  const handleExtractByInterval = () => {
    if (intervalSeconds <= 0) return
    
    const newFrames = []
    for (let time = 0; time < videoDuration; time += intervalSeconds) {
      const frame = {
        id: Date.now() + Math.random() + time,
        timestamp: time,
        selected: true,
      }
      newFrames.push(frame)
    }
    setFrames([...frames, ...newFrames])
    setSelectedFrames([...selectedFrames, ...newFrames.map(f => f.id)])
  }

  const toggleFrameSelection = (frameId) => {
    if (selectedFrames.includes(frameId)) {
      setSelectedFrames(selectedFrames.filter(id => id !== frameId))
    } else {
      setSelectedFrames([...selectedFrames, frameId])
    }
  }

  const handleSeekToFrame = (timestamp) => {
    if (videoRef.current) {
      videoRef.current.currentTime = timestamp
    }
  }

  const handleComplete = () => {
    const extractedFrames = frames.filter(f => selectedFrames.includes(f.id))
    onComplete({
      dataset,
      frames: extractedFrames,
      totalFrames: extractedFrames.length,
    })
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="video-frame-extraction-view">
      <div className="extraction-header">
        <div>
          <h1 className="page-title">Extract Frames from Video</h1>
          <p className="context-info">
            Project: {project.name} | Dataset: {dataset.name}
          </p>
        </div>
      </div>
      <div className="extraction-content">
        <div className="video-section">
          <div className="video-player-wrapper">
            {videoUrl && (
              <>
                <video
                  ref={videoRef}
                  src={videoUrl}
                  controls
                  className="video-player"
                  onLoadedMetadata={handleVideoLoaded}
                  onTimeUpdate={handleTimeUpdate}
                />
                <canvas ref={canvasRef} style={{ display: 'none' }} />
                <div className="video-controls">
                  <div className="time-display">
                    <span>{formatTime(currentTime)}</span>
                    <span>/</span>
                    <span>{formatTime(videoDuration)}</span>
                  </div>
                  <button
                    className="capture-btn"
                    onClick={handleCaptureCurrentFrame}
                  >
                    📸 Capture Frame
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
        <div className="extraction-panel">
          <div className="panel-section">
            <h2>Extraction Mode</h2>
            <div className="mode-selector">
              <button
                className={`mode-btn ${extractionMode === 'manual' ? 'active' : ''}`}
                onClick={() => setExtractionMode('manual')}
              >
                Manual Selection
              </button>
              <button
                className={`mode-btn ${extractionMode === 'interval' ? 'active' : ''}`}
                onClick={() => setExtractionMode('interval')}
              >
                Interval Based
              </button>
            </div>
          </div>

          {extractionMode === 'interval' && (
            <div className="panel-section">
              <h3>Interval Settings</h3>
              <div className="interval-controls">
                <label>
                  Extract frame every:
                  <input
                    type="number"
                    min="0.1"
                    step="0.1"
                    value={intervalSeconds}
                    onChange={(e) => setIntervalSeconds(parseFloat(e.target.value))}
                    className="interval-input"
                  />
                  seconds
                </label>
                <button
                  className="extract-interval-btn"
                  onClick={handleExtractByInterval}
                >
                  Extract Frames
                </button>
              </div>
            </div>
          )}

          <div className="panel-section">
            <h3>Extracted Frames ({selectedFrames.length} selected)</h3>
            <div className="frames-list">
              {frames.length === 0 ? (
                <p className="no-frames">No frames extracted yet. Use the video player to capture frames.</p>
              ) : (
                <div className="frames-grid">
                  {frames.map((frame) => (
                    <div
                      key={frame.id}
                      className={`frame-item ${selectedFrames.includes(frame.id) ? 'selected' : ''}`}
                      onClick={() => toggleFrameSelection(frame.id)}
                    >
                      <div className="frame-preview">
                        {frame.imageData ? (
                          <img src={frame.imageData} alt={`Frame at ${formatTime(frame.timestamp)}`} />
                        ) : (
                          <div className="frame-placeholder">
                            <span>{formatTime(frame.timestamp)}</span>
                          </div>
                        )}
                      </div>
                      <div className="frame-info">
                        <span className="frame-time">{formatTime(frame.timestamp)}</span>
                        <button
                          className="frame-seek-btn"
                          onClick={(e) => {
                            e.stopPropagation()
                            handleSeekToFrame(frame.timestamp)
                          }}
                        >
                          ⏯️
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="panel-actions">
            <button
              className="btn-primary"
              onClick={handleComplete}
              disabled={selectedFrames.length === 0}
            >
              Complete Extraction ({selectedFrames.length} frames)
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default VideoFrameExtractionView

