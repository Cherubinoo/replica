# Backend API - Replica Annotation Tool

Python Flask backend for the Replica annotation tool.

## Setup

1. **Install Python dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

2. **Run the server:**
   ```bash
   python app.py
   ```

   The server will start on `http://localhost:5000`

## API Endpoints

### Projects

- `GET /api/projects` - Get all projects
- `POST /api/projects` - Create a new project (creates folder automatically)
- `GET /api/projects/<id>` - Get a specific project
- `PUT /api/projects/<id>` - Update a project
- `DELETE /api/projects/<id>` - Delete a project and its folder

### Datasets

- `GET /api/datasets` - Get all datasets
- `POST /api/datasets` - Create a new dataset
- `PUT /api/datasets/<id>` - Update a dataset
- `DELETE /api/datasets/<id>` - Delete a dataset

### Health

- `GET /api/health` - Health check endpoint

## Project Folder Structure

When a project is created, the following folder structure is automatically created:

```
backend/storage/projects/
└── {project_id}/
    ├── datasets/
    ├── annotations/
    └── exports/
```

## Data Storage

- Projects are stored in `storage/projects.json`
- Datasets are stored in `storage/datasets.json`
- Project folders are created in `storage/projects/{project_id}/`

## CORS

CORS is enabled to allow frontend connections from `http://localhost:3000`

