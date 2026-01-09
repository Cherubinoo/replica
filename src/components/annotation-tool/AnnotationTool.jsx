import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './AnnotationTool.css'
import { initializeDummyData, loadDummyImageFile, loadDummyVideoFile } from '../../utils/dummyData'
import api from '../../utils/api'
import CreateProjectView from './create-project/CreateProjectView'
import ProjectDetailView from './create-project/ProjectDetailView'
import AddDatasetView from './add-dataset/AddDatasetView'
import VideoAnnotationView from './video-annotation/VideoAnnotationView'
import VideoEditingView from './video-editing/VideoEditingView'
import VideoFrameExtractionView from './video-frames/VideoFrameExtractionView'
import ProjectsListView from './projects/ProjectsListView'
import DatasetManagementView from './datasets/DatasetManagementView'
import DatasetOverviewView from './datasets/DatasetOverviewView'
import ImageAnnotationView from './image-annotation/ImageAnnotationView'

function AnnotationTool() {
  const navigate = useNavigate()
  const [activeView, setActiveView] = useState('home')
  const [viewMode, setViewMode] = useState('card') // 'card' or 'table'
  const [datasets, setDatasets] = useState([])
  const [projects, setProjects] = useState([])
  const [isDummyDataLoaded, setIsDummyDataLoaded] = useState(false)

  // Load projects and datasets from backend
  useEffect(() => {
    const loadData = async () => {
      try {
        // Try to load from backend first
        try {
          const backendProjects = await api.getProjects()
          if (backendProjects && backendProjects.length > 0) {
            setProjects(backendProjects)
            setIsDummyDataLoaded(true)
            return
          }
        } catch (backendError) {
          console.warn('Backend not available, loading dummy data:', backendError)
        }

        // Fallback to dummy data if backend is not available
        const dummyData = await initializeDummyData()
        if (dummyData.projects.length > 0) {
          setProjects(dummyData.projects)
        }
        if (dummyData.datasets.length > 0) {
          // Load actual file objects for dummy datasets
          const datasetsWithFiles = await Promise.all(
            dummyData.datasets.map(async (dataset) => {
              if (dataset.uploadType === 'images') {
                const imageFile = await loadDummyImageFile()
                return { ...dataset, files: imageFile ? [imageFile] : [] }
              } else if (dataset.uploadType === 'videos') {
                const videoFile = await loadDummyVideoFile()
                return { ...dataset, files: videoFile ? [videoFile] : [] }
              }
              return dataset
            })
          )
          setDatasets(datasetsWithFiles)
        }
        if (dummyData.processingJobs.length > 0) {
          setProcessingJobs(dummyData.processingJobs)
        }
        setIsDummyDataLoaded(true)
      } catch (error) {
        console.error('Error loading data:', error)
        setIsDummyDataLoaded(true)
      }
    }
    loadData()
  }, [])
  const [selectedProject, setSelectedProject] = useState(null)
  const [selectedDataset, setSelectedDataset] = useState(null)
  const [selectedVideoFile, setSelectedVideoFile] = useState(null)
  const [selectedImageFile, setSelectedImageFile] = useState(null)
  const [videoEditingData, setVideoEditingData] = useState(null)
  const [processingJobs, setProcessingJobs] = useState([])

  const handleBackClick = () => {
    navigate('/')
  }

  const handleCreateProject = async (projectData) => {
    try {
      if (selectedProject && selectedProject.id) {
        // Editing existing project
        try {
          const updatedProject = await api.updateProject(selectedProject.id, projectData)
          setProjects(projects.map((p) => (p.id === selectedProject.id ? updatedProject : p)))
          setSelectedProject(updatedProject)
          setActiveView('project-detail')
        } catch (error) {
          console.error('Error updating project:', error)
          // Fallback to local update
          const updatedProject = {
            ...selectedProject,
            ...projectData,
            lastUpdated: new Date().toLocaleString('en-US', { 
              year: 'numeric', 
              month: '2-digit', 
              day: '2-digit', 
              hour: '2-digit', 
              minute: '2-digit' 
            }),
          }
          setProjects(projects.map((p) => (p.id === selectedProject.id ? updatedProject : p)))
          setSelectedProject(updatedProject)
          setActiveView('project-detail')
        }
      } else {
        // Creating new project - backend will create folder automatically
        try {
          const newProject = await api.createProject(projectData)
          setProjects([...projects, newProject])
          setSelectedProject(newProject)
          setActiveView('add-dataset')
        } catch (error) {
          console.error('Error creating project:', error)
          // Fallback to local creation
          const newProject = {
            id: projects.length + 1,
            ...projectData,
            images: 0,
            videos: 0,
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
          setProjects([...projects, newProject])
          setSelectedProject(newProject)
          setActiveView('add-dataset')
        }
      }
    } catch (error) {
      console.error('Error in handleCreateProject:', error)
    }
  }

  const handleDatasetCreated = async (dataset, files) => {
    // If files are URLs from dummy data, convert them to File objects
    let processedFiles = files
    if (files && files.length > 0 && typeof files[0] === 'string') {
      try {
        if (dataset.uploadType === 'images') {
          const imageFile = await loadDummyImageFile()
          processedFiles = imageFile ? [imageFile] : files
        } else if (dataset.uploadType === 'videos') {
          const videoFile = await loadDummyVideoFile()
          processedFiles = videoFile ? [videoFile] : files
        }
      } catch (error) {
        console.warn('Could not load dummy file, using original:', error)
      }
    }

    const updatedDataset = {
      ...dataset,
      files: processedFiles,
    }
    
    setDatasets([...datasets, updatedDataset])
    setSelectedDataset(updatedDataset)
    
    // If dataset is video type, navigate to video editing first
    if (updatedDataset.uploadType === 'videos' && processedFiles && processedFiles.length > 0) {
      setSelectedVideoFile(processedFiles[0]) // Use first video file
      setActiveView('video-editing')
    } else if (updatedDataset.uploadType === 'images' && processedFiles && processedFiles.length > 0) {
      // If dataset is image type and project type is object detection, navigate to image annotation
      if (selectedProject && selectedProject.projectType === 'object-detection') {
        setSelectedImageFile(processedFiles[0]) // Use first image file
        setActiveView('image-annotation')
      } else {
        setActiveView('project-detail')
      }
    } else {
      setActiveView('project-detail')
    }
  }

  const handleImageAnnotationSave = (annotationData) => {
    // Update dataset with annotations
    const updatedDataset = {
      ...selectedDataset,
      annotations: annotationData.annotations,
      lastUpdated: new Date().toLocaleString('en-US', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
      }),
    }
    setDatasets(datasets.map(d => d.id === selectedDataset.id ? updatedDataset : d))
    setSelectedDataset(updatedDataset)
    setActiveView('project-detail')
  }

  const handleVideoEditingComplete = (editingData) => {
    setVideoEditingData(editingData)
    setActiveView('video-frame-extraction')
  }

  const handleFrameExtractionComplete = (extractionData) => {
    // Update dataset with extracted frames
    const updatedDataset = {
      ...selectedDataset,
      frames: extractionData.totalFrames,
      images: extractionData.totalFrames,
      status: 'completed',
    }
    setDatasets(datasets.map(d => d.id === selectedDataset.id ? updatedDataset : d))
    setSelectedDataset(updatedDataset)
    setActiveView('project-detail')
  }

  const handleVideoAnnotationSave = () => {
    setActiveView('project-detail')
  }

  const handleBackFromVideoAnnotation = () => {
    setActiveView('add-dataset')
  }

  const handleProjectSelect = (project) => {
    setSelectedProject(project)
    setActiveView('project-detail')
  }

  const handleEditProject = (project) => {
    setSelectedProject(project)
    setActiveView('create-project')
  }

  const handleBackFromCreate = () => {
    if (selectedProject && selectedProject.id) {
      // If editing, go back to project detail
      setActiveView('project-detail')
    } else {
      // If creating new, go back to datasets or home
      setSelectedProject(null)
      setActiveView('datasets')
    }
  }

  const handleDeleteProject = async (projectId) => {
    if (window.confirm('Are you sure you want to delete this project? This will also delete the project folder.')) {
      try {
        await api.deleteProject(projectId)
        setProjects(projects.filter((p) => p.id !== projectId))
        if (selectedProject && selectedProject.id === projectId) {
          setSelectedProject(null)
          setActiveView('projects')
        }
      } catch (error) {
        console.error('Error deleting project:', error)
        // Fallback to local deletion
        setProjects(projects.filter((p) => p.id !== projectId))
        if (selectedProject && selectedProject.id === projectId) {
          setSelectedProject(null)
          setActiveView('projects')
        }
      }
    }
  }

  const handleBackFromAddDataset = () => {
    setActiveView('create-project')
  }

  const handleBackToProjects = () => {
    setSelectedProject(null)
    setActiveView('datasets')
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return '#10b981'
      case 'processing':
        return '#3b82f6'
      case 'idle':
        return '#6b7280'
      case 'failed':
        return '#ef4444'
      default:
        return '#6b7280'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return '✓'
      case 'processing':
        return '⟳'
      case 'idle':
        return '○'
      case 'failed':
        return '✗'
      default:
        return '○'
    }
  }

  const handleRenameDataset = (datasetId, newName) => {
    setDatasets(datasets.map(d => 
      d.id === datasetId 
        ? { ...d, name: newName, lastUpdated: new Date().toLocaleString('en-US', { 
            year: 'numeric', 
            month: '2-digit', 
            day: '2-digit', 
            hour: '2-digit', 
            minute: '2-digit' 
          })}
        : d
    ))
  }

  const handleDeleteDataset = (datasetId) => {
    setDatasets(datasets.filter(d => d.id !== datasetId))
    if (selectedDataset && selectedDataset.id === datasetId) {
      setSelectedDataset(null)
      setActiveView('datasets')
    }
  }

  const handleCreateDatasetClick = () => {
    // If there's a selected project, use it, otherwise show a project selector
    if (projects.length === 0) {
      alert('Please create a project first before creating a dataset.')
      setActiveView('create-project')
      return
    }
    // Use the first project or selected project
    const projectToUse = selectedProject || projects[0]
    setSelectedProject(projectToUse)
    setActiveView('add-dataset')
  }

  const handleDatasetSelect = (dataset) => {
    setSelectedDataset(dataset)
    const project = projects.find(p => p.id === dataset.projectId)
    setSelectedProject(project || null)
    setActiveView('dataset-overview')
  }

  const handleBackFromOverview = () => {
    setActiveView('datasets')
  }

  const cancelJob = (jobId) => {
    setProcessingJobs(processingJobs.filter((job) => job.id !== jobId))
  }

  return (
    <div className="annotation-tool">
      {/* Top Navigation Bar */}
      <div className="top-nav">
        <div className="nav-left">
          <h1 className="platform-title">Annotation Tool</h1>
        </div>
        <div className="nav-right">
          <button
            className="btn-primary"
            onClick={() => setActiveView('create-project')}
          >
            + Create Project
          </button>
        </div>
      </div>

      <div className="dashboard-container">
        {/* Left Sidebar */}
        <div className="sidebar">
          <nav className="sidebar-nav">
            <button
              className={`nav-item home-item ${activeView === 'home' ? 'active' : ''}`}
              onClick={() => setActiveView('home')}
            >
              <span className="nav-icon">🏠</span>
              <span>Home</span>
            </button>
            <button
              className={`nav-item ${activeView === 'create-project' ? 'active' : ''}`}
              onClick={() => setActiveView('create-project')}
            >
              <span className="nav-icon">➕</span>
              <span>Create Project</span>
            </button>
            <button
              className={`nav-item ${activeView === 'projects' ? 'active' : ''}`}
              onClick={() => setActiveView('projects')}
            >
              <span className="nav-icon">📂</span>
              <span>Projects</span>
            </button>
            <button
              className={`nav-item ${activeView === 'datasets' ? 'active' : ''}`}
              onClick={() => setActiveView('datasets')}
            >
              <span className="nav-icon">📁</span>
              <span>Datasets</span>
            </button>
            <button
              className={`nav-item ${activeView === 'jobs' ? 'active' : ''}`}
              onClick={() => setActiveView('jobs')}
            >
              <span className="nav-icon">⚙️</span>
              <span>Processing Jobs</span>
            </button>
            <button
              className={`nav-item ${activeView === 'settings' ? 'active' : ''}`}
              onClick={() => setActiveView('settings')}
            >
              <span className="nav-icon">⚙️</span>
              <span>Settings</span>
            </button>
          </nav>
        </div>

        {/* Main Content Area */}
        <div className="main-content">
          {activeView === 'create-project' && (
            <CreateProjectView
              onCreate={handleCreateProject}
              project={selectedProject}
            />
          )}
          {activeView === 'add-dataset' && (
            <AddDatasetView
              project={selectedProject}
              onDatasetCreated={handleDatasetCreated}
            />
          )}
          {activeView === 'video-editing' && selectedProject && selectedDataset && selectedVideoFile && (
            <VideoEditingView
              project={selectedProject}
              dataset={selectedDataset}
              videoFile={selectedVideoFile}
              onComplete={handleVideoEditingComplete}
              onNext={handleVideoEditingComplete}
            />
          )}
          {activeView === 'video-frame-extraction' && selectedProject && selectedDataset && selectedVideoFile && (
            <VideoFrameExtractionView
              project={selectedProject}
              dataset={selectedDataset}
              videoFile={selectedVideoFile}
              onComplete={handleFrameExtractionComplete}
            />
          )}
          {activeView === 'video-annotation' && selectedProject && selectedDataset && (
            <VideoAnnotationView
              project={selectedProject}
              dataset={selectedDataset}
              onSave={handleVideoAnnotationSave}
            />
          )}
          {activeView === 'image-annotation' && selectedProject && selectedDataset && selectedImageFile && (
            <ImageAnnotationView
              project={selectedProject}
              dataset={selectedDataset}
              imageFile={selectedImageFile}
              onSave={handleImageAnnotationSave}
            />
          )}
          {activeView === 'projects' && (
            <ProjectsListView
              projects={projects}
              onProjectSelect={handleProjectSelect}
              onEditProject={handleEditProject}
              onDeleteProject={handleDeleteProject}
            />
          )}
          {activeView === 'project-detail' && selectedProject && (
            <ProjectDetailView 
              project={selectedProject}
            />
          )}
          {activeView === 'home' && (
            <div className="home-view">
              <div className="home-content">
                <div className="project-brief">
                  <h2 className="brief-title">Welcome to Annotation Tool</h2>
                  <div className="brief-section">
                    <h3>About the Project</h3>
                    <p>
                      REPLICA is a comprehensive computer vision platform designed for students 
                      to manage, annotate, and process image and video datasets. This annotation 
                      tool provides an intuitive interface for creating datasets, uploading media, 
                      and managing your computer vision projects all in one place.
                    </p>
                  </div>
                  <div className="brief-section">
                    <h3>Key Features</h3>
                    <ul className="features-list">
                      <li>Create and manage multiple datasets</li>
                      <li>Upload images and videos with ease</li>
                      <li>Track processing jobs and frame extraction</li>
                      <li>View and organize your media collections</li>
                      <li>Monitor dataset status and progress</li>
                    </ul>
                  </div>
                  <div className="brief-section">
                    <h3>Getting Started</h3>
                    <p>
                      Start by creating your first dataset or explore existing datasets. 
                      Upload your media files and let the platform handle frame extraction 
                      and processing automatically.
                    </p>
                    {!isDummyDataLoaded && (
                      <p style={{ color: '#6b7280', fontSize: '0.9rem', marginTop: '8px' }}>
                        Loading sample data...
                      </p>
                    )}
                    {isDummyDataLoaded && projects.length > 0 && (
                      <p style={{ color: '#10b981', fontSize: '0.9rem', marginTop: '8px', fontWeight: '500' }}>
                        ✓ {projects.length} sample project{projects.length !== 1 ? 's' : ''} loaded for testing
                      </p>
                    )}
                  </div>
                </div>
                <div className="action-tiles">
                  <div 
                    className="action-tile"
                    onClick={() => setActiveView('datasets')}
                  >
                    <div className="tile-icon-large">🚀</div>
                    <h3 className="tile-title-large">Get Started</h3>
                    <p className="tile-description-large">
                      Create your first dataset and begin uploading media files
                    </p>
                  </div>
                  <div 
                    className="action-tile"
                    onClick={() => setActiveView('datasets')}
                  >
                    <div className="tile-icon-large">✏️</div>
                    <h3 className="tile-title-large">Annotate</h3>
                    <p className="tile-description-large">
                      Start annotating your images and videos for computer vision projects
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
          {activeView === 'datasets' && (
            <DatasetManagementView
              datasets={datasets}
              projects={projects}
              onDatasetSelect={handleDatasetSelect}
              onRenameDataset={handleRenameDataset}
              onDeleteDataset={handleDeleteDataset}
              onCreateDataset={handleCreateDatasetClick}
              getStatusColor={getStatusColor}
              getStatusIcon={getStatusIcon}
            />
          )}
          {activeView === 'dataset-overview' && selectedDataset && (
            <DatasetOverviewView
              dataset={selectedDataset}
              project={selectedProject}
              onBack={handleBackFromOverview}
            />
          )}

          {activeView === 'jobs' && (
            <div className="jobs-view">
              <h2 className="section-title">Processing Jobs</h2>
              <div className="jobs-list">
                {processingJobs.map((job) => (
                  <div key={job.id} className="job-card">
                    <div className="job-header">
                      <div className="job-info">
                        <h3>{job.datasetName}</h3>
                        <p className="job-video">{job.videoName}</p>
                      </div>
                      <span
                        className="status-badge"
                        style={{ color: getStatusColor(job.state) }}
                      >
                        {getStatusIcon(job.state)} {job.state}
                      </span>
                    </div>
                    <div className="job-progress">
                      <div className="progress-bar">
                        <div
                          className="progress-fill"
                          style={{ width: `${job.progress}%` }}
                        ></div>
                      </div>
                      <div className="progress-text">
                        {job.extractedFrames} / {job.totalFrames} frames extracted ({job.progress}%)
                      </div>
                    </div>
                    <div className="job-actions">
                      <button className="btn-secondary-small">View Details</button>
                      <button
                        className="btn-danger-small"
                        onClick={() => cancelJob(job.id)}
                      >
                        Cancel Job
                      </button>
                    </div>
                  </div>
                ))}
                {processingJobs.length === 0 && (
                  <div className="empty-state">
                    <p>No active processing jobs.</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeView === 'settings' && (
            <div className="settings-view">
              <h2 className="section-title">Settings</h2>
              <div className="settings-content">
                <p>Settings configuration will be available in a future update.</p>
              </div>
            </div>
          )}
        </div>
      </div>

    </div>
  )
}

export default AnnotationTool
