import { useState } from 'react'
import './UploadMediaDialog.css'

function UploadMediaDialog({ onClose, datasets }) {
  const [selectedDataset, setSelectedDataset] = useState(datasets[0]?.id || '')
  const [uploadType, setUploadType] = useState('images')

  const handleFileSelect = (e) => {
    const files = e.target.files
    if (files.length > 0) {
      console.log(`Uploading ${files.length} ${uploadType} to dataset ${selectedDataset}`)
      // Handle file upload logic here
      alert(`Uploading ${files.length} ${uploadType}...`)
    }
  }

  return (
    <div className="dialog-overlay" onClick={onClose}>
      <div className="dialog-content" onClick={(e) => e.stopPropagation()}>
        <div className="dialog-header">
          <h2>Upload Media</h2>
          <button className="dialog-close" onClick={onClose}>
            ×
          </button>
        </div>
        <div className="dialog-form">
          <div className="form-group">
            <label htmlFor="dataset-select">Select Dataset</label>
            <select
              id="dataset-select"
              value={selectedDataset}
              onChange={(e) => setSelectedDataset(e.target.value)}
            >
              {datasets.map((dataset) => (
                <option key={dataset.id} value={dataset.id}>
                  {dataset.name}
                </option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Media Type</label>
            <div className="radio-group">
              <label>
                <input
                  type="radio"
                  value="images"
                  checked={uploadType === 'images'}
                  onChange={(e) => setUploadType(e.target.value)}
                />
                Images
              </label>
              <label>
                <input
                  type="radio"
                  value="videos"
                  checked={uploadType === 'videos'}
                  onChange={(e) => setUploadType(e.target.value)}
                />
                Videos
              </label>
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="file-input">Select Files</label>
            <input
              id="file-input"
              type="file"
              multiple
              accept={uploadType === 'images' ? 'image/*' : 'video/*'}
              onChange={handleFileSelect}
            />
          </div>
          <div className="dialog-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>
              Cancel
            </button>
            <button type="button" className="btn-primary" onClick={onClose}>
              Upload
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default UploadMediaDialog

