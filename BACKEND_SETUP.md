# Backend Setup Guide

## Python Backend for Replica Annotation Tool

### Prerequisites
- Python 3.8 or higher
- pip (Python package manager)

### Installation

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

   Or if you prefer using a virtual environment:
   ```bash
   python -m venv venv
   # On Windows:
   venv\Scripts\activate
   # On Linux/Mac:
   source venv/bin/activate
   
   pip install -r requirements.txt
   ```

### Running the Backend

**Option 1: Using Python directly**
```bash
python app.py
```

**Option 2: Using start script**
- Windows: `start.bat`
- Linux/Mac: `chmod +x start.sh && ./start.sh`

The server will start on `http://localhost:5000`

### API Endpoints

#### Projects
- `GET /api/projects` - Get all projects
- `POST /api/projects` - Create a new project (creates folder automatically)
- `GET /api/projects/<id>` - Get specific project
- `PUT /api/projects/<id>` - Update project
- `DELETE /api/projects/<id>` - Delete project and folder

#### Datasets
- `GET /api/datasets` - Get all datasets
- `POST /api/datasets` - Create dataset
- `PUT /api/datasets/<id>` - Update dataset
- `DELETE /api/datasets/<id>` - Delete dataset

#### Health
- `GET /api/health` - Health check

### Project Folder Structure

When you create a project, the backend automatically creates:

```
backend/storage/projects/
└── {project_id}/
    ├── datasets/      # Dataset files
    ├── annotations/   # Annotation files
    └── exports/      # Exported data
```

### Data Storage

- Projects: `backend/storage/projects.json`
- Datasets: `backend/storage/datasets.json`
- Project folders: `backend/storage/projects/{project_id}/`

### Frontend Integration

The frontend automatically tries to connect to the backend at `http://localhost:5000`. If the backend is not available, it falls back to dummy data.

### Testing

1. Start the backend server
2. Start the frontend (`npm run dev`)
3. Create a project - it will automatically create a folder
4. Check `backend/storage/projects/` to see the created folders

### Troubleshooting

**Port already in use:**
- Change the port in `app.py` (line: `app.run(debug=True, port=5000)`)
- Update `API_BASE_URL` in `src/utils/api.js`

**CORS errors:**
- Make sure `flask-cors` is installed
- Check that CORS is enabled in `app.py`

**Folder not created:**
- Check file permissions
- Ensure `storage/` directory exists
- Check console for error messages

