import { Routes, Route } from 'react-router-dom'
import MainApp from './components/MainApp'
import AnnotationTool from './components/annotation-tool/AnnotationTool'

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainApp />} />
      <Route path="/annotation-tool" element={<AnnotationTool />} />
    </Routes>
  )
}

export default App

