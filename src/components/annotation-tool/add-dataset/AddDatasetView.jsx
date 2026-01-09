import { useState } from 'react'
import './AddDatasetView.css'

function AddDatasetView({ project, onDatasetCreated }) {
  const [datasetName, setDatasetName] = useState('')
  const [uploadType, setUploadType] = useState('images')
  const [selectedFiles, setSelectedFiles] = useState([])

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files)
    setSelectedFiles(files)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (datasetName.trim() && project && selectedFiles.length > 0) {
      const dataset = {
        id: Date.now(),
        name: datasetName.trim(),
        projectId: project.id,
        uploadType,
        files: selectedFiles,
        images: uploadType === 'images' ? selectedFiles.length : 0,
        videos: uploadType === 'videos' ? selectedFiles.length : 0,
        frames: 0,
        status: 'idle',
        lastUpdated: new Date().toLocaleString('en-US', { 
          year: 'numeric', 
          month: '2-digit', 
          day: '2-digit', 
          hour: '2-digit', 
          minute: '2-digit' 
        }),
      }
      onDatasetCreated(dataset, selectedFiles)
    }
  }

  if (!project) {
    return (
      <div className="add-dataset-view">
        <div className="error-message">No project selected</div>
      </div>
    )
  }

  return (
    <div className="add-dataset-view">
      <div className="add-dataset-header">
        <div>
          <h1 className="page-title">Add Dataset</h1>
          <p className="project-context">Project: {project.name}</p>
        </div>
      </div>
      <div className="add-dataset-content">
        <div className="form-container">
          <form onSubmit={handleSubmit} className="add-dataset-form">
            <div className="form-group">
              <label htmlFor="dataset-name">Dataset Name *</label>
              <input
                id="dataset-name"
                type="text"
                value={datasetName}
                onChange={(e) => setDatasetName(e.target.value)}
                placeholder="Enter dataset name..."
                autoFocus
                required
              />
            </div>
            <div className="form-group">
              <label>Media Type *</label>
              <div className="radio-group">
                <label className="radio-option">
                  <input
                    type="radio"
                    value="images"
                    checked={uploadType === 'images'}
                    onChange={(e) => {
                      setUploadType(e.target.value)
                      setSelectedFiles([])
                    }}
                  />
                  <span>Images</span>
                </label>
                <label className="radio-option">
                  <input
                    type="radio"
                    value="videos"
                    checked={uploadType === 'videos'}
                    onChange={(e) => {
                      setUploadType(e.target.value)
                      setSelectedFiles([])
                    }}
                  />
                  <span>Videos</span>
                </label>
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="file-input">Select Files *</label>
              <div className="file-input-wrapper">
                <input
                  id="file-input"
                  type="file"
                  multiple
                  accept={uploadType === 'images' ? 'image/*' : 'video/*'}
                  onChange={handleFileSelect}
                  required
                />
                {selectedFiles.length > 0 && (
                  <div className="selected-files">
                    <p>{selectedFiles.length} file(s) selected</p>
                  </div>
                )}
              </div>
            </div>
            <div className="form-actions">
              <button type="submit" className="btn-primary">
                Add Dataset
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default AddDatasetView

