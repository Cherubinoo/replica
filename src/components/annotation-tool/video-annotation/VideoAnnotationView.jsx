import { useState } from 'react'
import './VideoAnnotationView.css'

function VideoAnnotationView({ project, dataset, onSave }) {
  const [selectedVideo, setSelectedVideo] = useState(null)
  const [annotations, setAnnotations] = useState([])
  const [isEditing, setIsEditing] = useState(false)

  const handleVideoSelect = (e) => {
    const file = e.target.files[0]
    if (file) {
      const videoUrl = URL.createObjectURL(file)
      setSelectedVideo({ file, url: videoUrl })
    }
  }

  const handleSave = () => {
    // Save annotations and video
    if (onSave) {
      onSave({
        dataset,
        video: selectedVideo,
        annotations,
      })
    }
  }

  return (
    <div className="video-annotation-view">
      <div className="video-annotation-header">
        <div>
          <h1 className="page-title">Video Annotation</h1>
          <p className="context-info">
            Project: {project.name} | Dataset: {dataset.name}
          </p>
        </div>
      </div>
      <div className="video-annotation-content">
        <div className="video-section">
          <div className="video-upload-area">
            {!selectedVideo ? (
              <div className="upload-placeholder">
                <label htmlFor="video-upload" className="upload-label">
                  <span className="upload-icon">🎥</span>
                  <span className="upload-text">Click to upload video</span>
                  <input
                    id="video-upload"
                    type="file"
                    accept="video/*"
                    onChange={handleVideoSelect}
                    style={{ display: 'none' }}
                  />
                </label>
              </div>
            ) : (
              <div className="video-player-container">
                <video
                  src={selectedVideo.url}
                  controls
                  className="video-player"
                />
                <button
                  className="change-video-btn"
                  onClick={() => {
                    setSelectedVideo(null)
                    setAnnotations([])
                  }}
                >
                  Change Video
                </button>
              </div>
            )}
          </div>
        </div>
        <div className="annotation-panel">
          <div className="panel-header">
            <h2>Annotation Tools</h2>
            <button
              className={`edit-toggle-btn ${isEditing ? 'active' : ''}`}
              onClick={() => setIsEditing(!isEditing)}
            >
              {isEditing ? '✓ Editing' : '✏️ Edit Mode'}
            </button>
          </div>
          <div className="annotation-controls">
            <div className="control-group">
              <h3>Drawing Tools</h3>
              <div className="tool-buttons">
                <button className="tool-btn" disabled={!isEditing}>
                  📦 Bounding Box
                </button>
                <button className="tool-btn" disabled={!isEditing}>
                  ✏️ Polygon
                </button>
                <button className="tool-btn" disabled={!isEditing}>
                  🔘 Circle
                </button>
                <button className="tool-btn" disabled={!isEditing}>
                  📍 Keypoint
                </button>
              </div>
            </div>
            <div className="control-group">
              <h3>Labels</h3>
              <div className="labels-list">
                <input
                  type="text"
                  placeholder="Add label..."
                  className="label-input"
                  disabled={!isEditing}
                />
                <div className="existing-labels">
                  {annotations.length === 0 && (
                    <p className="no-labels">No labels added yet</p>
                  )}
                </div>
              </div>
            </div>
            <div className="control-group">
              <h3>Frame Controls</h3>
              <div className="frame-controls">
                <button className="frame-btn" disabled={!selectedVideo}>
                  ⏮️ First
                </button>
                <button className="frame-btn" disabled={!selectedVideo}>
                  ⏪ Prev
                </button>
                <button className="frame-btn" disabled={!selectedVideo}>
                  ⏩ Next
                </button>
                <button className="frame-btn" disabled={!selectedVideo}>
                  ⏭️ Last
                </button>
              </div>
            </div>
          </div>
          <div className="annotation-actions">
            <button
              className="btn-primary"
              onClick={handleSave}
              disabled={!selectedVideo}
            >
              Save Annotations
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default VideoAnnotationView
