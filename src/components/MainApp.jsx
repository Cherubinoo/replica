import { useNavigate } from 'react-router-dom'
import './MainApp.css'

function MainApp() {
  const navigate = useNavigate()

  const handleAnnotationToolClick = () => {
    navigate('/annotation-tool')
  }

  return (
    <div className="main-app">
      <div className="main-container">
        <div className="header-section">
          <h1 className="main-title">Replica</h1>
          <p className="subtitle">all in a single for students</p>
        </div>
        <div className="tools-section">
          <div 
            className="tool-tile"
            onClick={handleAnnotationToolClick}
          >
            <div className="tile-icon">📝</div>
            <h3 className="tile-title">Annotation Tool</h3>
            <p className="tile-description">Create and manage annotations</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MainApp

