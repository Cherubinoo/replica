import { useState } from 'react'
import './ProjectsListView.css'

function ProjectsListView({ projects, onProjectSelect, onEditProject, onDeleteProject }) {
  const [searchQuery, setSearchQuery] = useState('')
  const [viewMode, setViewMode] = useState('card')

  const filteredProjects = projects.filter((project) =>
    project.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const projectTypeLabels = {
    'object-detection': 'Object Detection',
    'classification': 'Classification',
    'instance-segmentation': 'Instance Segmentation',
    'keypoint-detection': 'Keypoint Detection',
    'multimodal': 'Multimodal',
    'semantic-segmentation': 'Semantic Segmentation',
  }

  return (
    <div className="projects-list-view">
      <div className="projects-header">
        <h1 className="page-title">Projects</h1>
        <div className="header-actions">
          <div className="search-container">
            <input
              type="text"
              placeholder="Search projects..."
              className="search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <span className="search-icon">🔍</span>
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
      </div>
      <div className="projects-content">
        {viewMode === 'card' ? (
          <div className="projects-grid">
            {filteredProjects.map((project) => (
              <div key={project.id} className="project-card">
                <div className="project-card-header">
                  <h3 className="project-card-name">{project.name}</h3>
                  <div className="project-card-actions">
                    <button
                      className="action-icon-btn"
                      onClick={() => onEditProject(project)}
                      title="Edit Project"
                    >
                      ✏️
                    </button>
                    <button
                      className="action-icon-btn"
                      onClick={() => onDeleteProject(project.id)}
                      title="Delete Project"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
                <div className="project-card-info">
                  <div className="info-row">
                    <span className="info-label">Type:</span>
                    <span className="info-value">
                      {projectTypeLabels[project.projectType] || project.projectType}
                      {project.classificationType && (
                        <span className="classification-badge">
                          {' '}({project.classificationType === 'single-label' ? 'Single Label' : 'Multi Label'})
                        </span>
                      )}
                    </span>
                  </div>
                  <div className="info-row">
                    <span className="info-label">Visibility:</span>
                    <span className="info-value">{project.visibility}</span>
                  </div>
                  <div className="info-row">
                    <span className="info-label">Images:</span>
                    <span className="info-value">{project.images}</span>
                  </div>
                  <div className="info-row">
                    <span className="info-label">Videos:</span>
                    <span className="info-value">{project.videos}</span>
                  </div>
                  <div className="info-row">
                    <span className="info-label">Updated:</span>
                    <span className="info-value">{project.lastUpdated}</span>
                  </div>
                </div>
                <button
                  className="view-project-btn"
                  onClick={() => onProjectSelect(project)}
                >
                  View Project
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="projects-table">
            <table>
              <thead>
                <tr>
                  <th>Project Name</th>
                  <th>Type</th>
                  <th>Visibility</th>
                  <th>Images</th>
                  <th>Videos</th>
                  <th>Updated</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredProjects.map((project) => (
                  <tr key={project.id}>
                    <td>
                      <strong>{project.name}</strong>
                    </td>
                    <td>
                      {projectTypeLabels[project.projectType] || project.projectType}
                      {project.classificationType && (
                        <span className="classification-badge">
                          {' '}({project.classificationType === 'single-label' ? 'Single' : 'Multi'})
                        </span>
                      )}
                    </td>
                    <td>{project.visibility}</td>
                    <td>{project.images}</td>
                    <td>{project.videos}</td>
                    <td>{project.lastUpdated}</td>
                    <td>
                      <div className="table-actions">
                        <button
                          className="action-btn-small"
                          onClick={() => onProjectSelect(project)}
                        >
                          View
                        </button>
                        <button
                          className="action-btn-small"
                          onClick={() => onEditProject(project)}
                        >
                          Edit
                        </button>
                        <button
                          className="action-btn-small delete"
                          onClick={() => onDeleteProject(project.id)}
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
        {filteredProjects.length === 0 && (
          <div className="empty-state">
            <p>No projects found. Create your first project to get started.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default ProjectsListView

