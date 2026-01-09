# Dummy Data Folder

This folder contains sample media files used for testing and project management.

## Files

- `sample-image.png` - Sample image file for image annotation testing
- `sample-video.mp4` - Sample video file for video processing and annotation testing

## Usage

These files are automatically loaded when the application starts and can be used to:
- Test image annotation features
- Test video editing and frame extraction
- Demonstrate project workflows
- Test dataset management

## Adding More Dummy Data

To add more dummy files:
1. Place your files in this folder
2. Update `src/utils/dummyData.js` to include references to new files
3. The files will be accessible at `/dummy-data/[filename]`

