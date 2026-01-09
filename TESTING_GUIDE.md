# Testing Guide - Video Editing Tool

## How to Access Video Editing Tool

### Step-by-Step Navigation:

1. **Start the Application**
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` in your browser

2. **Navigate to Annotation Tool**
   - Click on the "Annotation Tool" tile on the main page

3. **Create a Project**
   - Click "Create Project" button (top nav or sidebar)
   - Fill in:
     - Project Name: (e.g., "Test Project")
     - Annotation Group: (optional)
     - Visibility: Select any option
     - Project Type: Select any type
   - Click "Create Project"

4. **Add Dataset with Video**
   - You'll be taken to "Add Dataset" page
   - Enter Dataset Name: (e.g., "Test Video Dataset")
   - Select **"Videos"** as Media Type (important!)
   - Click "Select Files" and choose a video file
   - Click "Add Dataset"

5. **Video Editing Tool Opens**
   - After adding a video dataset, you'll automatically be taken to the Video Editing tool
   - Here you can test:
     - Crop functionality
     - Split functionality
     - Timeline controls

## Quick Test URL

You can also directly test by navigating to:
- Main App: `http://localhost:3000/`
- Annotation Tool: `http://localhost:3000/annotation-tool`

## Browser DevTools

To inspect the video editing tool:
1. Open Browser DevTools (F12)
2. Go to Console tab to see any errors
3. Go to Elements/Inspector tab to inspect the DOM
4. Go to Network tab to see file uploads

## Testing Checklist

- [ ] Video player loads correctly
- [ ] Timeline displays properly
- [ ] Crop mode works (set start/end times)
- [ ] Split mode works (add split points)
- [ ] Visual indicators show on timeline
- [ ] Buttons have proper hover effects
- [ ] "Continue to Frame Extraction" button works

