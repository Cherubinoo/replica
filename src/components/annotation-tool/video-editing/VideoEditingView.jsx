import { useState, useRef, useEffect } from 'react'
import './VideoEditingView.css'

function VideoEditingView({ project, dataset, videoFile, onComplete, onNext }) {
  const [videoUrl, setVideoUrl] = useState(null)
  const [videoDuration, setVideoDuration] = useState(0)
  const [currentTime, setCurrentTime] = useState(0)
  const [cropStart, setCropStart] = useState(0)
  const [cropEnd, setCropEnd] = useState(0)
  const [splitPoints, setSplitPoints] = useState([])
  const [editingMode, setEditingMode] = useState('crop') // 'crop' or 'split'
  const videoRef = useRef(null)

  useEffect(() => {
    if (videoFile) {
      const url = URL.createObjectURL(videoFile)
      setVideoUrl(url)
      return () => URL.revokeObjectURL(url)
    }
  }, [videoFile])

  useEffect(() => {
    if (videoDuration > 0 && cropEnd === 0) {
      setCropEnd(videoDuration)
    }
  }, [videoDuration, cropEnd])

  const handleVideoLoaded = () => {
    if (videoRef.current) {
      setVideoDuration(videoRef.current.duration)
      setCropEnd(videoRef.current.duration)
    }
  }

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime)
    }
  }

  const handleSetCropStart = () => {
    setCropStart(currentTime)
  }

  const handleSetCropEnd = () => {
    setCropEnd(currentTime)
  }

  const handleAddSplitPoint = () => {
    if (!splitPoints.includes(currentTime)) {
      setSplitPoints([...splitPoints, currentTime].sort((a, b) => a - b))
    }
  }

  const handleRemoveSplitPoint = (point) => {
    setSplitPoints(splitPoints.filter(p => p !== point))
  }

  const handleApplyCrop = () => {
    // In a real implementation, this would apply the crop to the video
    // For now, we'll just pass the crop parameters
    onComplete({
      cropStart,
      cropEnd,
      splitPoints: [],
    })
  }

  const handleApplySplit = () => {
    // In a real implementation, this would split the video
    onComplete({
      cropStart: 0,
      cropEnd: videoDuration,
      splitPoints,
    })
  }

  const handleNext = () => {
    onNext({
      cropStart,
      cropEnd,
      splitPoints,
    })
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="video-editing-view">
      <div className="editing-header">
        <div>
          <h1 className="page-title">Edit Video</h1>
          <p className="context-info">
            Project: {project.name} | Dataset: {dataset.name}
          </p>
        </div>
      </div>
      <div className="editing-content">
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
                <div className="video-timeline">
                  <div className="timeline-bar">
                    <div
                      className="crop-indicator"
                      style={{
                        left: `${(cropStart / videoDuration) * 100}%`,
                        width: `${((cropEnd - cropStart) / videoDuration) * 100}%`,
                      }}
                    />
                    {splitPoints.map((point, index) => (
                      <div
                        key={index}
                        className="split-marker"
                        style={{ left: `${(point / videoDuration) * 100}%` }}
                      />
                    ))}
                    <div
                      className="playhead"
                      style={{ left: `${(currentTime / videoDuration) * 100}%` }}
                    />
                  </div>
                  <div className="timeline-labels">
                    <span>{formatTime(cropStart)}</span>
                    <span>{formatTime(cropEnd)}</span>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
        <div className="editing-panel">
          <div className="panel-section">
            <h2>Editing Tools</h2>
            <div className="mode-selector">
              <button
                className={`mode-btn ${editingMode === 'crop' ? 'active' : ''}`}
                onClick={() => setEditingMode('crop')}
              >
                <span className="icon-crop"></span>
                <span>Crop Video</span>
              </button>
              <button
                className={`mode-btn ${editingMode === 'split' ? 'active' : ''}`}
                onClick={() => setEditingMode('split')}
              >
                <span className="icon-split"></span>
                <span>Split Video</span>
              </button>
            </div>
          </div>

          {editingMode === 'crop' && (
            <div className="panel-section">
              <h3>Crop Video</h3>
              <div className="crop-controls">
                <div className="control-item">
                  <label className="control-label">
                    <span className="label-icon">⏱</span>
                    Start Time
                  </label>
                  <div className="time-control">
                    <div className="time-display-value">{formatTime(cropStart)}</div>
                    <button
                      className="set-time-btn"
                      onClick={handleSetCropStart}
                      title="Set start time from current playback position"
                    >
                      <span className="btn-icon">📍</span>
                      Set from Current
                    </button>
                  </div>
                </div>
                <div className="control-item">
                  <label className="control-label">
                    <span className="label-icon">⏱</span>
                    End Time
                  </label>
                  <div className="time-control">
                    <div className="time-display-value">{formatTime(cropEnd)}</div>
                    <button
                      className="set-time-btn"
                      onClick={handleSetCropEnd}
                      title="Set end time from current playback position"
                    >
                      <span className="btn-icon">📍</span>
                      Set from Current
                    </button>
                  </div>
                </div>
                <div className="control-item">
                  <label className="control-label">
                    <span className="label-icon">⏳</span>
                    Duration
                  </label>
                  <div className="duration-display">
                    <span className="duration-value">{formatTime(cropEnd - cropStart)}</span>
                  </div>
                </div>
                <button
                  className="apply-btn"
                  onClick={handleApplyCrop}
                >
                  <span className="btn-icon">✓</span>
                  Apply Crop
                </button>
              </div>
            </div>
          )}

          {editingMode === 'split' && (
            <div className="panel-section">
              <h3>Split Video</h3>
              <div className="split-controls">
                <div className="control-item">
                  <button
                    className="add-split-btn"
                    onClick={handleAddSplitPoint}
                    title="Add a split point at the current playback position"
                  >
                    <span className="btn-icon">+</span>
                    Add Split Point at Current Time
                  </button>
                </div>
                {splitPoints.length > 0 && (
                  <div className="split-points-list">
                    <div className="split-points-header">
                      <span className="points-count">{splitPoints.length} Split Point{splitPoints.length !== 1 ? 's' : ''}</span>
                    </div>
                    <div className="split-points-container">
                      {splitPoints.map((point, index) => (
                        <div key={index} className="split-point-item">
                          <div className="point-info">
                            <span className="point-number">#{index + 1}</span>
                            <span className="point-time">{formatTime(point)}</span>
                          </div>
                          <button
                            className="remove-btn"
                            onClick={() => handleRemoveSplitPoint(point)}
                            title="Remove this split point"
                          >
                            <span className="remove-icon">×</span>
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                <button
                  className="apply-btn"
                  onClick={handleApplySplit}
                >
                  <span className="btn-icon">✓</span>
                  Apply Split
                </button>
              </div>
            </div>
          )}

          <div className="panel-actions">
            <button
              className="btn-primary"
              onClick={handleNext}
            >
              <span>Continue to Frame Extraction</span>
              <span className="arrow-icon">→</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default VideoEditingView

