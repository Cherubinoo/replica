import { useState } from 'react'
import './CreateProjectView.css'

function CreateProjectView({ onCreate, project: existingProject }) {
  const [projectName, setProjectName] = useState(existingProject?.name || '')
  const [annotationGroup, setAnnotationGroup] = useState(existingProject?.annotationGroup || '')
  const [visibility, setVisibility] = useState(existingProject?.visibility || 'private')
  const [projectType, setProjectType] = useState(existingProject?.projectType || 'object-detection')
  const [classificationType, setClassificationType] = useState(existingProject?.classificationType || 'single-label')

  const projectTypes = [
    { value: 'object-detection', label: 'Object Detection' },
    { value: 'classification', label: 'Classification' },
    { value: 'instance-segmentation', label: 'Instance Segmentation' },
    { value: 'keypoint-detection', label: 'Keypoint Detection' },
    { value: 'multimodal', label: 'Multimodal' },
    { value: 'semantic-segmentation', label: 'Semantic Segmentation' },
  ]

  const handleProjectTypeChange = (type) => {
    setProjectType(type)
    // Reset classification type when switching away from classification
    if (type !== 'classification') {
      setClassificationType('single-label')
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (projectName.trim() && projectType) {
      const project = {
        name: projectName.trim(),
        annotationGroup: annotationGroup.trim(),
        visibility,
        projectType,
        ...(projectType === 'classification' && { classificationType }),
      }
      onCreate(project)
    }
  }

  return (
    <div className="create-project-view">
      <div className="create-project-header">
        <h1 className="page-title">{existingProject ? 'Edit Project' : 'Create New Project'}</h1>
      </div>
      <div className="create-project-content">
        <div className="form-container">
          <form onSubmit={handleSubmit} className="create-project-form">
            <div className="form-group">
              <label htmlFor="project-name">Project Name *</label>
              <input
                id="project-name"
                type="text"
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                placeholder="Enter project name..."
                autoFocus
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="annotation-group">Annotation Group</label>
              <input
                id="annotation-group"
                type="text"
                value={annotationGroup}
                onChange={(e) => setAnnotationGroup(e.target.value)}
                placeholder="Enter annotation group..."
              />
            </div>
            <div className="form-group">
              <label htmlFor="visibility">Visibility</label>
              <select
                id="visibility"
                value={visibility}
                onChange={(e) => setVisibility(e.target.value)}
              >
                <option value="private">Private</option>
                <option value="public">Public</option>
                <option value="shared">Shared</option>
              </select>
            </div>
            <div className="form-group">
              <label>Project Type *</label>
              <div className="project-type-options">
                {projectTypes.map((type) => (
                  <div key={type.value} className="project-type-wrapper">
                    <button
                      type="button"
                      className={`project-type-option ${projectType === type.value ? 'selected' : ''}`}
                      onClick={() => handleProjectTypeChange(type.value)}
                    >
                      <div className="project-type-content">
                        <div className="project-type-label">{type.label}</div>
                        {type.value === 'classification' && projectType === 'classification' && (
                          <div className="classification-buttons-inside">
                            <button
                              type="button"
                              className={`classification-type-option-inside ${classificationType === 'single-label' ? 'selected' : ''}`}
                              onClick={(e) => {
                                e.stopPropagation()
                                setClassificationType('single-label')
                              }}
                            >
                              Single Label
                            </button>
                            <button
                              type="button"
                              className={`classification-type-option-inside ${classificationType === 'multi-label' ? 'selected' : ''}`}
                              onClick={(e) => {
                                e.stopPropagation()
                                setClassificationType('multi-label')
                              }}
                            >
                              Multi Label
                            </button>
                          </div>
                        )}
                      </div>
                      <div className="project-type-video-container">
                        {/* Sample video will be added here */}
                        <div className="video-placeholder">
                          <span className="video-icon">🎥</span>
                        </div>
                      </div>
                    </button>
                  </div>
                ))}
              </div>
            </div>
            <div className="form-actions">
              <button type="submit" className="btn-primary">
                {existingProject ? 'Update Project' : 'Create Project'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default CreateProjectView

