# Replica - Frontend Project

A modern React frontend application with a main app and a separate annotation tool.

## Features

- **Main App**: Welcome page with navigation to annotation tool
- **Annotation Tool**: Separate application accessible via routing
- **Modular Architecture**: Main app remains untouched when using annotation tool

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will open at `http://localhost:3000`

### Build

```bash
npm run build
```

## Project Structure

```
replica/
├── src/
│   ├── components/
│   │   ├── MainApp.jsx       # Main welcome page
│   │   ├── MainApp.css
│   │   ├── AnnotationTool.jsx # Separate annotation tool app
│   │   └── AnnotationTool.css
│   ├── App.jsx               # Router configuration
│   ├── main.jsx              # Entry point
│   └── index.css             # Global styles
├── index.html
├── package.json
└── vite.config.js
```

## Usage

1. Start the development server
2. You'll see the main app with "Welcome to Front End" message
3. Click the "Annotation Tool" button to navigate to the separate annotation tool
4. Use the "Back to Main" button to return to the main app

