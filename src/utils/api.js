// API utility for backend communication

const API_BASE_URL = 'http://localhost:5000/api'

export const api = {
  // Projects
  async getProjects() {
    const response = await fetch(`${API_BASE_URL}/projects`)
    if (!response.ok) throw new Error('Failed to fetch projects')
    return response.json()
  },

  async createProject(projectData) {
    const response = await fetch(`${API_BASE_URL}/projects`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(projectData),
    })
    if (!response.ok) throw new Error('Failed to create project')
    return response.json()
  },

  async updateProject(projectId, projectData) {
    const response = await fetch(`${API_BASE_URL}/projects/${projectId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(projectData),
    })
    if (!response.ok) throw new Error('Failed to update project')
    return response.json()
  },

  async deleteProject(projectId) {
    const response = await fetch(`${API_BASE_URL}/projects/${projectId}`, {
      method: 'DELETE',
    })
    if (!response.ok) throw new Error('Failed to delete project')
    return response.json()
  },

  // Datasets
  async getDatasets() {
    const response = await fetch(`${API_BASE_URL}/datasets`)
    if (!response.ok) throw new Error('Failed to fetch datasets')
    return response.json()
  },

  async createDataset(datasetData) {
    const response = await fetch(`${API_BASE_URL}/datasets`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(datasetData),
    })
    if (!response.ok) throw new Error('Failed to create dataset')
    return response.json()
  },

  async updateDataset(datasetId, datasetData) {
    const response = await fetch(`${API_BASE_URL}/datasets/${datasetId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(datasetData),
    })
    if (!response.ok) throw new Error('Failed to update dataset')
    return response.json()
  },

  async deleteDataset(datasetId) {
    const response = await fetch(`${API_BASE_URL}/datasets/${datasetId}`, {
      method: 'DELETE',
    })
    if (!response.ok) throw new Error('Failed to delete dataset')
    return response.json()
  },

  // Health check
  async healthCheck() {
    const response = await fetch(`${API_BASE_URL}/health`)
    if (!response.ok) throw new Error('Backend is not healthy')
    return response.json()
  },
}

export default api

