import { useState } from 'react'
import './DatasetOverviewView.css'

function DatasetOverviewView({ dataset, project, onBack }) {
  const [activeTab, setActiveTab] = useState('overview')

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'media', label: 'Media' },
    { id: 'annotations', label: 'Annotations' },
    { id: 'settings', label: 'Settings' },
  ]

  return (
    <div className="dataset-overview-view">
      <div className="overview-header">
        <div className="header-content">
          <h1 className="dataset-title">{dataset.name}</h1>
          <p className="dataset-meta">
            Project: {project?.name || 'Unknown'} | Status: <span style={{ color: '#3b82f6' }}>{dataset.status}</span>
          </p>
        </div>
      </div>

      <div className="overview-tabs">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="overview-content">
        {activeTab === 'overview' && (
          <div className="overview-section">
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon">🖼️</div>
                <div className="stat-info">
                  <div className="stat-value">{dataset.images.toLocaleString()}</div>
                  <div className="stat-label">Images</div>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">🎥</div>
                <div className="stat-info">
                  <div className="stat-value">{dataset.videos}</div>
                  <div className="stat-label">Videos</div>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">📊</div>
                <div className="stat-info">
                  <div className="stat-value">{dataset.frames.toLocaleString()}</div>
                  <div className="stat-label">Frames</div>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">⏰</div>
                <div className="stat-info">
                  <div className="stat-value">{dataset.lastUpdated}</div>
                  <div className="stat-label">Last Updated</div>
                </div>
              </div>
            </div>
            <div className="info-section">
              <h2>Dataset Information</h2>
              <div className="info-grid">
                <div className="info-item">
                  <span className="info-label">Dataset ID:</span>
                  <span className="info-value">{dataset.id}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Project:</span>
                  <span className="info-value">{project?.name || 'N/A'}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Status:</span>
                  <span className="info-value">{dataset.status}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Media Type:</span>
                  <span className="info-value">{dataset.uploadType || 'Mixed'}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'media' && (
          <div className="overview-section">
            <div className="media-placeholder">
              <p>Media files will be displayed here</p>
              <p className="placeholder-subtitle">Upload and manage your images and videos</p>
            </div>
          </div>
        )}

        {activeTab === 'annotations' && (
          <div className="overview-section">
            <div className="media-placeholder">
              <p>Annotations will be displayed here</p>
              <p className="placeholder-subtitle">View and manage your annotations</p>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="overview-section">
            <div className="settings-content">
              <h2>Dataset Settings</h2>
              <p>Dataset configuration options will be available here.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default DatasetOverviewView

