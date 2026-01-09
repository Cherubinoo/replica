import { useState } from 'react'
import './CreateProjectDialog.css'

function CreateProjectDialog({ onClose, onCreate }) {
  const [projectName, setProjectName] = useState('')
  const [annotationGroup, setAnnotationGroup] = useState('')
  const [visibility, setVisibility] = useState('private')
  const [projectType, setProjectType] = useState('object-detection')

  const projectTypes = [
    { value: 'object-detection', label: 'Object Detection' },
    { value: 'classification', label: 'Classification' },
    { value: 'instance-segmentation', label: 'Instance Segmentation' },
    { value: 'keypoint-detection', label: 'Keypoint Detection' },
    { value: 'multimodal', label: 'Multimodal' },
    { value: 'semantic-segmentation', label: 'Semantic Segmentation' },
  ]

  const handleSubmit = (e) => {
    e.preventDefault()
    if (projectName.trim()) {
      const project = {
        name: projectName.trim(),
        annotationGroup: annotationGroup.trim(),
        visibility,
        projectType,
      }
      onCreate(project)
      // Reset form
      setProjectName('')
      setAnnotationGroup('')
      setVisibility('private')
      setProjectType('object-detection')
    }
  }

  return (
    <div className="dialog-overlay" onClick={onClose}>
      <div className="dialog-content create-project-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="dialog-header">
          <h2>Create New Project</h2>
          <button className="dialog-close" onClick={onClose}>
            ×
          </button>
        </div>
        <form onSubmit={handleSubmit} className="dialog-form">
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
            <label htmlFor="project-type">Project Type *</label>
            <select
              id="project-type"
              value={projectType}
              onChange={(e) => setProjectType(e.target.value)}
              required
            >
              {projectTypes.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          </div>
          <div className="dialog-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Create Project
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CreateProjectDialog

