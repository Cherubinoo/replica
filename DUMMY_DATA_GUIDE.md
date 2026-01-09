# Dummy Data Guide

## Overview

The application includes dummy data for testing and project management. Sample image and video files are automatically loaded when you start the application.

## Dummy Data Location

All dummy data files are stored in: `public/dummy-data/`

### Current Files:
- `sample-image.png` - Sample image for image annotation testing
- `sample-video.mp4` - Sample video for video processing testing

## Pre-loaded Data

When the application starts, the following dummy data is automatically loaded:

### Projects (3 sample projects):
1. **Object Detection Project** - Object detection project with 1 image
2. **Video Analysis Project** - Classification project with 1 video
3. **Multi-Class Detection** - Instance segmentation project

### Datasets (2 sample datasets):
1. **Sample Image Dataset** - Contains the sample image
2. **Sample Video Dataset** - Contains the sample video

### Processing Jobs (1 sample job):
- Video frame extraction job for the sample video

## Using Dummy Data

### For Testing:
1. Navigate to **Projects** to see the pre-loaded projects
2. Navigate to **Datasets** to see the pre-loaded datasets
3. Click on any project to view details
4. Use the sample image/video for annotation testing

### For Image Annotation:
1. Go to **Projects** → Select "Object Detection Project"
2. The project already has a dataset with the sample image
3. You can start annotating immediately

### For Video Processing:
1. Go to **Projects** → Select "Video Analysis Project"
2. The project has a dataset with the sample video
3. You can test video editing and frame extraction

## Adding More Dummy Data

To add more dummy files:

1. **Add files to the dummy-data folder:**
   ```bash
   # Copy your files to public/dummy-data/
   cp your-image.jpg public/dummy-data/
   cp your-video.mp4 public/dummy-data/
   ```

2. **Update dummyData.js:**
   - Edit `src/utils/dummyData.js`
   - Add new entries to `dummyProjects` or `dummyDatasets`
   - Update file paths to reference your new files

3. **Restart the dev server:**
   ```bash
   npm run dev
   ```

## File Structure

```
replica/
├── public/
│   └── dummy-data/
│       ├── sample-image.png
│       ├── sample-video.mp4
│       └── README.md
├── src/
│   └── utils/
│       └── dummyData.js
└── DUMMY_DATA_GUIDE.md
```

## API Functions

The `dummyData.js` utility provides:

- `initializeDummyData()` - Loads all dummy data
- `loadDummyImageFile()` - Loads the sample image as a File object
- `loadDummyVideoFile()` - Loads the sample video as a File object
- `getDummyImageUrl()` - Returns the image URL path
- `getDummyVideoUrl()` - Returns the video URL path

## Notes

- Dummy data is loaded automatically on application start
- Files are served from the `public` folder, accessible at `/dummy-data/`
- The dummy data persists during the session but resets on page refresh
- For production, you would replace this with actual backend API calls

