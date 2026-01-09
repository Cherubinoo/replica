import { useState } from 'react'
import './CreateDatasetDialog.css'

function CreateDatasetDialog({ onClose, onCreate }) {
  const [datasetName, setDatasetName] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (datasetName.trim()) {
      onCreate(datasetName.trim())
      setDatasetName('')
    }
  }

  return (
    <div className="dialog-overlay" onClick={onClose}>
      <div className="dialog-content" onClick={(e) => e.stopPropagation()}>
        <div className="dialog-header">
          <h2>Create New Dataset</h2>
          <button className="dialog-close" onClick={onClose}>
            ×
          </button>
        </div>
        <form onSubmit={handleSubmit} className="dialog-form">
          <div className="form-group">
            <label htmlFor="dataset-name">Dataset Name</label>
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
          <div className="dialog-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Create Dataset
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CreateDatasetDialog

