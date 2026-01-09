import { useState } from 'react'
import './DatasetManagementView.css'

function DatasetManagementView({ 
  datasets, 
  projects,
  onDatasetSelect, 
  onRenameDataset, 
  onDeleteDataset,
  onCreateDataset,
  getStatusColor,
  getStatusIcon
}) {
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [viewMode, setViewMode] = useState('card')
  const [editingDatasetId, setEditingDatasetId] = useState(null)
  const [editName, setEditName] = useState('')

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'idle', label: 'Idle' },
    { value: 'processing', label: 'Processing' },
    { value: 'completed', label: 'Completed' },
    { value: 'failed', label: 'Failed' },
  ]

  const filteredDatasets = datasets.filter((dataset) => {
    const matchesSearch = dataset.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === 'all' || dataset.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const handleStartRename = (dataset) => {
    setEditingDatasetId(dataset.id)
    setEditName(dataset.name)
  }

  const handleCancelRename = () => {
    setEditingDatasetId(null)
    setEditName('')
  }

  const handleSaveRename = (datasetId) => {
    if (editName.trim()) {
      onRenameDataset(datasetId, editName.trim())
      setEditingDatasetId(null)
      setEditName('')
    }
  }

  const handleDelete = (datasetId) => {
    if (window.confirm('Are you sure you want to delete this dataset? This action cannot be undone.')) {
      onDeleteDataset(datasetId)
    }
  }

  const getProjectName = (projectId) => {
    const project = projects.find(p => p.id === projectId)
    return project ? project.name : 'Unknown Project'
  }

  return (
    <div className="dataset-management-view">
      <div className="datasets-header">
        <div className="header-left">
          <h1 className="page-title">Datasets</h1>
          <p className="subtitle">{filteredDatasets.length} dataset{filteredDatasets.length !== 1 ? 's' : ''} found</p>
        </div>
        <div className="header-actions">
          <button
            className="btn-create-dataset"
            onClick={onCreateDataset}
          >
            <span className="btn-icon">+</span>
            Create Dataset
          </button>
        </div>
      </div>

      <div className="view-controls">
        <div className="controls-left">
          <div className="search-container">
            <input
              type="text"
              placeholder="Search datasets..."
              className="search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <span className="search-icon">🔍</span>
          </div>
          <select
            className="status-filter"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            {statusOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
        <div className="view-toggle">
          <button
            className={`toggle-btn ${viewMode === 'card' ? 'active' : ''}`}
            onClick={() => setViewMode('card')}
            title="Card View"
          >
            ▦
          </button>
          <button
            className={`toggle-btn ${viewMode === 'table' ? 'active' : ''}`}
            onClick={() => setViewMode('table')}
            title="Table View"
          >
            ☰
          </button>
        </div>
      </div>

      <div className="datasets-content">
        {viewMode === 'card' ? (
          <div className="datasets-grid">
            {filteredDatasets.map((dataset) => (
              <div key={dataset.id} className="dataset-card">
                <div className="dataset-card-header">
                  {editingDatasetId === dataset.id ? (
                    <div className="rename-input-group">
                      <input
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="rename-input"
                        autoFocus
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') handleSaveRename(dataset.id)
                          if (e.key === 'Escape') handleCancelRename()
                        }}
                      />
                      <div className="rename-actions">
                        <button
                          className="rename-save-btn"
                          onClick={() => handleSaveRename(dataset.id)}
                        >
                          ✓
                        </button>
                        <button
                          className="rename-cancel-btn"
                          onClick={handleCancelRename}
                        >
                          ✕
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <h3 className="dataset-name">{dataset.name}</h3>
                      <div className="dataset-actions-menu">
                        <button
                          className="action-menu-btn"
                          onClick={() => handleStartRename(dataset)}
                          title="Rename Dataset"
                        >
                          ✏️
                        </button>
                        <button
                          className="action-menu-btn delete"
                          onClick={() => handleDelete(dataset.id)}
                          title="Delete Dataset"
                        >
                          🗑️
                        </button>
                      </div>
                    </>
                  )}
                </div>
                <div className="dataset-status-header">
                  <span
                    className="status-badge"
                    style={{ color: getStatusColor(dataset.status) }}
                  >
                    {getStatusIcon(dataset.status)} {dataset.status}
                  </span>
                  {dataset.projectId && (
                    <span className="project-badge">
                      {getProjectName(dataset.projectId)}
                    </span>
                  )}
                </div>
                <div className="dataset-stats">
                  <div className="stat-item">
                    <span className="stat-label">Images:</span>
                    <span className="stat-value">{dataset.images.toLocaleString()}</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-label">Videos:</span>
                    <span className="stat-value">{dataset.videos}</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-label">Frames:</span>
                    <span className="stat-value">{dataset.frames.toLocaleString()}</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-label">Updated:</span>
                    <span className="stat-value">{dataset.lastUpdated}</span>
                  </div>
                </div>
                <div className="dataset-actions">
                  <button 
                    className="btn-open"
                    onClick={() => onDatasetSelect(dataset)}
                  >
                    View Overview
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="datasets-table">
            <table>
              <thead>
                <tr>
                  <th>Dataset Name</th>
                  <th>Project</th>
                  <th>Images</th>
                  <th>Videos</th>
                  <th>Frames</th>
                  <th>Status</th>
                  <th>Last Updated</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredDatasets.map((dataset) => (
                  <tr key={dataset.id}>
                    <td>
                      {editingDatasetId === dataset.id ? (
                        <div className="rename-input-group-inline">
                          <input
                            type="text"
                            value={editName}
                            onChange={(e) => setEditName(e.target.value)}
                            className="rename-input-inline"
                            autoFocus
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') handleSaveRename(dataset.id)
                              if (e.key === 'Escape') handleCancelRename()
                            }}
                          />
                          <button
                            className="rename-save-btn-small"
                            onClick={() => handleSaveRename(dataset.id)}
                          >
                            ✓
                          </button>
                          <button
                            className="rename-cancel-btn-small"
                            onClick={handleCancelRename}
                          >
                            ✕
                          </button>
                        </div>
                      ) : (
                        <strong>{dataset.name}</strong>
                      )}
                    </td>
                    <td>
                      {dataset.projectId ? getProjectName(dataset.projectId) : '-'}
                    </td>
                    <td>{dataset.images.toLocaleString()}</td>
                    <td>{dataset.videos}</td>
                    <td>{dataset.frames.toLocaleString()}</td>
                    <td>
                      <span
                        className="status-badge"
                        style={{ color: getStatusColor(dataset.status) }}
                      >
                        {getStatusIcon(dataset.status)} {dataset.status}
                      </span>
                    </td>
                    <td>{dataset.lastUpdated}</td>
                    <td>
                      <div className="table-actions">
                        <button
                          className="action-btn-small"
                          onClick={() => onDatasetSelect(dataset)}
                        >
                          View
                        </button>
                        <button
                          className="action-btn-small"
                          onClick={() => handleStartRename(dataset)}
                        >
                          Rename
                        </button>
                        <button
                          className="action-btn-small delete"
                          onClick={() => handleDelete(dataset.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {filteredDatasets.length === 0 && (
          <div className="empty-state">
            <p>
              {searchQuery || statusFilter !== 'all' 
                ? 'No datasets match your filters. Try adjusting your search or filter criteria.'
                : 'No datasets found. Create your first dataset to get started.'}
            </p>
            {!searchQuery && statusFilter === 'all' && (
              <button className="btn-create-empty" onClick={onCreateDataset}>
                + Create Dataset
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default DatasetManagementView

