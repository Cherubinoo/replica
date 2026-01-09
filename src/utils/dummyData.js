// Dummy data for testing and project management

export const dummyProjects = [
  {
    id: 1,
    name: 'Object Detection Project',
    annotationGroup: 'Computer Vision',
    visibility: 'private',
    projectType: 'object-detection',
    images: 1,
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
  },
  {
    id: 2,
    name: 'Video Analysis Project',
    annotationGroup: 'Video Processing',
    visibility: 'public',
    projectType: 'classification',
    classificationType: 'single-label',
    images: 0,
    videos: 1,
    frames: 0,
    status: 'processing',
    lastUpdated: new Date().toLocaleString('en-US', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    }),
  },
  {
    id: 3,
    name: 'Multi-Class Detection',
    annotationGroup: 'Research',
    visibility: 'shared',
    projectType: 'instance-segmentation',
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
  },
]

export const dummyDatasets = [
  {
    id: 1,
    name: 'Sample Image Dataset',
    projectId: 1,
    uploadType: 'images',
    files: [
      {
        name: 'sample-image.png',
        path: '/dummy-data/sample-image.png',
        type: 'image/png',
        size: 0,
      }
    ],
    images: 1,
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
    annotations: [],
  },
  {
    id: 2,
    name: 'Sample Video Dataset',
    projectId: 2,
    uploadType: 'videos',
    files: [
      {
        name: 'sample-video.mp4',
        path: '/dummy-data/sample-video.mp4',
        type: 'video/mp4',
        size: 0,
      }
    ],
    images: 0,
    videos: 1,
    frames: 0,
    status: 'processing',
    lastUpdated: new Date().toLocaleString('en-US', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    }),
    annotations: [],
  },
]

export const dummyProcessingJobs = [
  {
    id: 1,
    datasetId: 2,
    datasetName: 'Sample Video Dataset',
    videoName: 'sample-video.mp4',
    status: 'processing',
    framesExtracted: 45,
    totalFrames: 120,
    progress: 37.5,
    startedAt: new Date(Date.now() - 30000).toLocaleString('en-US', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    }),
  },
]

// Helper function to load dummy image file
export const loadDummyImageFile = async () => {
  try {
    const response = await fetch('/dummy-data/sample-image.png')
    if (!response.ok) {
      console.warn('Dummy image not found, using placeholder')
      return null
    }
    const blob = await response.blob()
    return new File([blob], 'sample-image.png', { type: 'image/png' })
  } catch (error) {
    console.warn('Error loading dummy image:', error)
    return null
  }
}

// Helper function to load dummy video file
export const loadDummyVideoFile = async () => {
  try {
    const response = await fetch('/dummy-data/sample-video.mp4')
    if (!response.ok) {
      console.warn('Dummy video not found, using placeholder')
      return null
    }
    const blob = await response.blob()
    return new File([blob], 'sample-video.mp4', { type: 'video/mp4' })
  } catch (error) {
    console.warn('Error loading dummy video:', error)
    return null
  }
}

// Get dummy image URL for direct use
export const getDummyImageUrl = () => {
  return '/dummy-data/sample-image.png'
}

// Get dummy video URL for direct use
export const getDummyVideoUrl = () => {
  return '/dummy-data/sample-video.mp4'
}

// Helper function to initialize dummy data
export const initializeDummyData = async () => {
  const imageFile = await loadDummyImageFile()
  const videoFile = await loadDummyVideoFile()
  
  return {
    projects: dummyProjects,
    datasets: dummyDatasets.map((dataset, index) => {
      if (dataset.uploadType === 'images' && imageFile) {
        return { ...dataset, files: [imageFile] }
      }
      if (dataset.uploadType === 'videos' && videoFile) {
        return { ...dataset, files: [videoFile] }
      }
      return dataset
    }),
    processingJobs: dummyProcessingJobs,
  }
}

export default {
  dummyProjects,
  dummyDatasets,
  dummyProcessingJobs,
  loadDummyImageFile,
  loadDummyVideoFile,
  initializeDummyData,
}

