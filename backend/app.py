from flask import Flask, request, jsonify
from flask_cors import CORS
import os
import json
from datetime import datetime
from pathlib import Path

app = Flask(__name__)
CORS(app)  # Enable CORS for frontend

# Base directories
BASE_DIR = Path(__file__).parent
STORAGE_DIR = BASE_DIR / 'storage'
PROJECTS_DIR = STORAGE_DIR / 'projects'
DATASETS_DIR = STORAGE_DIR / 'datasets'

# Ensure directories exist
PROJECTS_DIR.mkdir(parents=True, exist_ok=True)
DATASETS_DIR.mkdir(parents=True, exist_ok=True)

def get_project_path(project_id):
    """Get the folder path for a project"""
    return PROJECTS_DIR / str(project_id)

def create_project_folder(project_id):
    """Create a folder for a project"""
    project_path = get_project_path(project_id)
    project_path.mkdir(parents=True, exist_ok=True)
    
    # Create subdirectories
    (project_path / 'datasets').mkdir(exist_ok=True)
    (project_path / 'annotations').mkdir(exist_ok=True)
    (project_path / 'exports').mkdir(exist_ok=True)
    
    return str(project_path)

@app.route('/api/projects', methods=['GET'])
def get_projects():
    """Get all projects"""
    projects = []
    projects_file = STORAGE_DIR / 'projects.json'
    
    if projects_file.exists():
        with open(projects_file, 'r') as f:
            projects = json.load(f)
    
    return jsonify(projects)

@app.route('/api/projects', methods=['POST'])
def create_project():
    """Create a new project and its folder"""
    data = request.json
    
    # Generate project ID
    projects_file = STORAGE_DIR / 'projects.json'
    projects = []
    
    if projects_file.exists():
        with open(projects_file, 'r') as f:
            projects = json.load(f)
    
    # Get next ID
    project_id = max([p.get('id', 0) for p in projects], default=0) + 1
    
    # Create project object
    project = {
        'id': project_id,
        'name': data.get('name', 'Untitled Project'),
        'annotationGroup': data.get('annotationGroup', ''),
        'visibility': data.get('visibility', 'private'),
        'projectType': data.get('projectType', 'object-detection'),
        'classificationType': data.get('classificationType'),
        'images': 0,
        'videos': 0,
        'frames': 0,
        'status': 'idle',
        'createdAt': datetime.now().isoformat(),
        'lastUpdated': datetime.now().strftime('%Y-%m-%d %H:%M'),
        'folderPath': f'projects/{project_id}'
    }
    
    # Create project folder
    project_folder = create_project_folder(project_id)
    project['folderPath'] = project_folder
    
    # Save project metadata
    projects.append(project)
    with open(projects_file, 'w') as f:
        json.dump(projects, f, indent=2)
    
    return jsonify(project), 201

@app.route('/api/projects/<int:project_id>', methods=['GET'])
def get_project(project_id):
    """Get a specific project"""
    projects_file = STORAGE_DIR / 'projects.json'
    
    if projects_file.exists():
        with open(projects_file, 'r') as f:
            projects = json.load(f)
        
        project = next((p for p in projects if p['id'] == project_id), None)
        if project:
            return jsonify(project)
    
    return jsonify({'error': 'Project not found'}), 404

@app.route('/api/projects/<int:project_id>', methods=['PUT'])
def update_project(project_id):
    """Update a project"""
    data = request.json
    projects_file = STORAGE_DIR / 'projects.json'
    
    if not projects_file.exists():
        return jsonify({'error': 'No projects found'}), 404
    
    with open(projects_file, 'r') as f:
        projects = json.load(f)
    
    project_index = next((i for i, p in enumerate(projects) if p['id'] == project_id), None)
    if project_index is None:
        return jsonify({'error': 'Project not found'}), 404
    
    # Update project
    projects[project_index].update({
        'name': data.get('name', projects[project_index]['name']),
        'annotationGroup': data.get('annotationGroup', projects[project_index].get('annotationGroup', '')),
        'visibility': data.get('visibility', projects[project_index]['visibility']),
        'projectType': data.get('projectType', projects[project_index]['projectType']),
        'classificationType': data.get('classificationType', projects[project_index].get('classificationType')),
        'lastUpdated': datetime.now().strftime('%Y-%m-%d %H:%M')
    })
    
    with open(projects_file, 'w') as f:
        json.dump(projects, f, indent=2)
    
    return jsonify(projects[project_index])

@app.route('/api/projects/<int:project_id>', methods=['DELETE'])
def delete_project(project_id):
    """Delete a project and its folder"""
    projects_file = STORAGE_DIR / 'projects.json'
    
    if not projects_file.exists():
        return jsonify({'error': 'No projects found'}), 404
    
    with open(projects_file, 'r') as f:
        projects = json.load(f)
    
    project = next((p for p in projects if p['id'] == project_id), None)
    if not project:
        return jsonify({'error': 'Project not found'}), 404
    
    # Delete project folder
    project_path = get_project_path(project_id)
    if project_path.exists():
        import shutil
        shutil.rmtree(project_path)
    
    # Remove from list
    projects = [p for p in projects if p['id'] != project_id]
    
    with open(projects_file, 'w') as f:
        json.dump(projects, f, indent=2)
    
    return jsonify({'message': 'Project deleted successfully'}), 200

@app.route('/api/datasets', methods=['GET'])
def get_datasets():
    """Get all datasets"""
    datasets = []
    datasets_file = STORAGE_DIR / 'datasets.json'
    
    if datasets_file.exists():
        with open(datasets_file, 'r') as f:
            datasets = json.load(f)
    
    return jsonify(datasets)

@app.route('/api/datasets', methods=['POST'])
def create_dataset():
    """Create a new dataset"""
    data = request.json
    
    datasets_file = STORAGE_DIR / 'datasets.json'
    datasets = []
    
    if datasets_file.exists():
        with open(datasets_file, 'r') as f:
            datasets = json.load(f)
    
    dataset_id = max([d.get('id', 0) for d in datasets], default=0) + 1
    
    dataset = {
        'id': dataset_id,
        'name': data.get('name', 'Untitled Dataset'),
        'projectId': data.get('projectId'),
        'uploadType': data.get('uploadType', 'images'),
        'images': data.get('images', 0),
        'videos': data.get('videos', 0),
        'frames': data.get('frames', 0),
        'status': 'idle',
        'createdAt': datetime.now().isoformat(),
        'lastUpdated': datetime.now().strftime('%Y-%m-%d %H:%M'),
        'annotations': []
    }
    
    datasets.append(dataset)
    with open(datasets_file, 'w') as f:
        json.dump(datasets, f, indent=2)
    
    return jsonify(dataset), 201

@app.route('/api/datasets/<int:dataset_id>', methods=['PUT'])
def update_dataset(dataset_id):
    """Update a dataset"""
    data = request.json
    datasets_file = STORAGE_DIR / 'datasets.json'
    
    if not datasets_file.exists():
        return jsonify({'error': 'No datasets found'}), 404
    
    with open(datasets_file, 'r') as f:
        datasets = json.load(f)
    
    dataset_index = next((i for i, d in enumerate(datasets) if d['id'] == dataset_id), None)
    if dataset_index is None:
        return jsonify({'error': 'Dataset not found'}), 404
    
    datasets[dataset_index].update({
        'name': data.get('name', datasets[dataset_index]['name']),
        'images': data.get('images', datasets[dataset_index]['images']),
        'videos': data.get('videos', datasets[dataset_index]['videos']),
        'frames': data.get('frames', datasets[dataset_index]['frames']),
        'status': data.get('status', datasets[dataset_index]['status']),
        'annotations': data.get('annotations', datasets[dataset_index].get('annotations', [])),
        'lastUpdated': datetime.now().strftime('%Y-%m-%d %H:%M')
    })
    
    with open(datasets_file, 'w') as f:
        json.dump(datasets, f, indent=2)
    
    return jsonify(datasets[dataset_index])

@app.route('/api/datasets/<int:dataset_id>', methods=['DELETE'])
def delete_dataset(dataset_id):
    """Delete a dataset"""
    datasets_file = STORAGE_DIR / 'datasets.json'
    
    if not datasets_file.exists():
        return jsonify({'error': 'No datasets found'}), 404
    
    with open(datasets_file, 'r') as f:
        datasets = json.load(f)
    
    datasets = [d for d in datasets if d['id'] != dataset_id]
    
    with open(datasets_file, 'w') as f:
        json.dump(datasets, f, indent=2)
    
    return jsonify({'message': 'Dataset deleted successfully'}), 200

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'storage_dir': str(STORAGE_DIR),
        'projects_count': len(list(PROJECTS_DIR.iterdir())) if PROJECTS_DIR.exists() else 0
    })

if __name__ == '__main__':
    app.run(debug=True, port=5000, host='0.0.0.0')

