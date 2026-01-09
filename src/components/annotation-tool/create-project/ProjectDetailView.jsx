import { useNavigate } from 'react-router-dom'
import './ProjectDetailView.css'

function ProjectDetailView({ project }) {
  const navigate = useNavigate()

  const projectTypeLabels = {
    'object-detection': 'Object Detection',
    'classification': 'Classification',
    'instance-segmentation': 'Instance Segmentation',
    'keypoint-detection': 'Keypoint Detection',
    'multimodal': 'Multimodal',
    'semantic-segmentation': 'Semantic Segmentation',
  }

  const visibilityLabels = {
    'private': 'Private',
    'public': 'Public',
    'shared': 'Shared',
  }

  return (
    <div className="project-detail-view">
      <div className="project-header">
        <h1 className="project-title">{project.name}</h1>
      </div>
      <div className="project-content">
        <div className="project-info-card">
          <h2>Project Information</h2>
          <div className="info-grid">
            <div className="info-item">
              <span className="info-label">Project Name:</span>
              <span className="info-value">{project.name}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Annotation Group:</span>
              <span className="info-value">{project.annotationGroup || 'Not specified'}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Visibility:</span>
              <span className="info-value">{visibilityLabels[project.visibility] || project.visibility}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Project Type:</span>
              <span className="info-value">
                {projectTypeLabels[project.projectType] || project.projectType}
                {project.projectType === 'classification' && project.classificationType && (
                  <span className="classification-type-badge">
                    {' '}({project.classificationType === 'single-label' ? 'Single Label' : 'Multi Label'})
                  </span>
                )}
              </span>
            </div>
          </div>
        </div>
        <div className="project-workspace">
          <h2>Project Workspace</h2>
          <p className="workspace-message">
            Your project workspace is ready. Start by uploading images or videos to begin annotation.
          </p>
          <div className="workspace-actions">
            <button className="action-btn primary">
              📤 Upload Media
            </button>
            <button className="action-btn secondary">
              📁 View Datasets
            </button>
            <button className="action-btn secondary">
              ⚙️ Project Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProjectDetailView

