import { useState, useRef, useEffect } from 'react'
import './ImageAnnotationView.css'

function ImageAnnotationView({ project, dataset, imageFile, onSave }) {
  const [imageUrl, setImageUrl] = useState(null)
  const [annotations, setAnnotations] = useState([])
  const [selectedAnnotation, setSelectedAnnotation] = useState(null)
  const [isDrawing, setIsDrawing] = useState(false)
  const [drawStart, setDrawStart] = useState(null)
  const [currentBox, setCurrentBox] = useState(null)
  const [labels, setLabels] = useState([])
  const [newLabel, setNewLabel] = useState('')
  const [selectedClass, setSelectedClass] = useState('')
  const [isEditing, setIsEditing] = useState(true)
  
  const canvasRef = useRef(null)
  const imageRef = useRef(null)
  const containerRef = useRef(null)

  useEffect(() => {
    if (imageFile) {
      const url = URL.createObjectURL(imageFile)
      setImageUrl(url)
      return () => URL.revokeObjectURL(url)
    }
  }, [imageFile])

  useEffect(() => {
    if (imageUrl && imageRef.current) {
      const img = imageRef.current
      const drawWhenReady = () => {
        // Small delay to ensure image is fully rendered
        setTimeout(() => {
          drawAnnotations()
        }, 50)
      }
      
      if (img.complete) {
        drawWhenReady()
      } else {
        img.onload = drawWhenReady
      }
    }
  }, [imageUrl, annotations, selectedAnnotation, currentBox])

  useEffect(() => {
    const handleResize = () => {
      if (imageUrl) {
        setTimeout(() => {
          drawAnnotations()
        }, 100)
      }
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [imageUrl])

  const drawAnnotations = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    
    const ctx = canvas.getContext('2d')
    const img = imageRef.current
    if (!img || !img.complete) return

    // Get the actual displayed image dimensions
    const imgRect = img.getBoundingClientRect()
    const scaleX = img.naturalWidth / imgRect.width
    const scaleY = img.naturalHeight / imgRect.height
    
    // Set canvas size to match displayed image size
    canvas.width = imgRect.width
    canvas.height = imgRect.height
    canvas.style.width = `${imgRect.width}px`
    canvas.style.height = `${imgRect.height}px`
    canvas.style.left = `${imgRect.left - imgRect.left}px`
    canvas.style.top = `${imgRect.top - imgRect.top}px`

    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.save()
    ctx.scale(scaleX, scaleY)

    annotations.forEach((annotation, index) => {
      const { x, y, width, height, label, color } = annotation
      const isSelected = selectedAnnotation === index

      // Draw bounding box
      ctx.strokeStyle = isSelected ? '#3b82f6' : color || '#10b981'
      ctx.lineWidth = (isSelected ? 3 : 2) / scaleX
      ctx.setLineDash([])
      ctx.strokeRect(x, y, width, height)

      // Draw fill with transparency
      const fillColor = isSelected 
        ? 'rgba(59, 130, 246, 0.15)' 
        : (color ? color + '26' : 'rgba(16, 185, 129, 0.15)')
      ctx.fillStyle = fillColor
      ctx.fillRect(x, y, width, height)

      // Draw label background
      if (label) {
        ctx.font = `${12 / scaleX}px sans-serif`
        const textMetrics = ctx.measureText(label)
        const textWidth = textMetrics.width
        const textHeight = 20 / scaleY

        ctx.fillStyle = isSelected ? '#3b82f6' : (color || '#10b981')
        ctx.fillRect(x, Math.max(0, y - textHeight), textWidth + 10 / scaleX, textHeight)

        // Draw label text
        ctx.fillStyle = 'white'
        ctx.fillText(label, x + 5 / scaleX, Math.max(textHeight - 5 / scaleY, y - 5 / scaleY))
      }

      // Draw resize handles if selected
      if (isSelected) {
        const handleSize = 8 / scaleX
        const handles = [
          { x: x, y: y }, // top-left
          { x: x + width, y: y }, // top-right
          { x: x, y: y + height }, // bottom-left
          { x: x + width, y: y + height }, // bottom-right
          { x: x + width / 2, y: y }, // top-center
          { x: x + width / 2, y: y + height }, // bottom-center
          { x: x, y: y + height / 2 }, // left-center
          { x: x + width, y: y + height / 2 }, // right-center
        ]

        handles.forEach(handle => {
          ctx.fillStyle = '#3b82f6'
          ctx.fillRect(handle.x - handleSize / 2, handle.y - handleSize / 2, handleSize, handleSize)
          ctx.strokeStyle = 'white'
          ctx.lineWidth = 1 / scaleX
          ctx.strokeRect(handle.x - handleSize / 2, handle.y - handleSize / 2, handleSize, handleSize)
        })
      }
    })

    // Draw current box being drawn
    if (currentBox) {
      const { x, y, width, height } = currentBox
      ctx.strokeStyle = '#3b82f6'
      ctx.lineWidth = 2 / scaleX
      ctx.setLineDash([5, 5])
      ctx.strokeRect(x, y, width, height)
      ctx.fillStyle = 'rgba(59, 130, 246, 0.1)'
      ctx.fillRect(x, y, width, height)
    }

    ctx.restore()
  }

  const getMousePos = (e) => {
    const container = containerRef.current
    if (!container) return { x: 0, y: 0 }
    
    const rect = container.getBoundingClientRect()
    const img = imageRef.current
    if (!img || !img.complete) return { x: 0, y: 0 }

    // Get the actual displayed image dimensions
    const imgRect = img.getBoundingClientRect()
    
    // Calculate mouse position relative to the image
    const mouseX = e.clientX - imgRect.left
    const mouseY = e.clientY - imgRect.top
    
    // Calculate scale factors
    const scaleX = img.naturalWidth / imgRect.width
    const scaleY = img.naturalHeight / imgRect.height

    // Convert to natural image coordinates
    return {
      x: mouseX * scaleX,
      y: mouseY * scaleY,
    }
  }

  const handleMouseDown = (e) => {
    if (!isEditing) return

    const pos = getMousePos(e)
    const clickedAnnotation = annotations.findIndex((ann, index) => {
      return (
        pos.x >= ann.x &&
        pos.x <= ann.x + ann.width &&
        pos.y >= ann.y &&
        pos.y <= ann.y + ann.height
      )
    })

    if (clickedAnnotation !== -1) {
      setSelectedAnnotation(clickedAnnotation)
      setIsDrawing(false)
      return
    }

    setIsDrawing(true)
    setDrawStart(pos)
    setSelectedAnnotation(null)
  }

  const handleMouseMove = (e) => {
    if (!isDrawing || !drawStart) return

    const pos = getMousePos(e)
    const width = Math.abs(pos.x - drawStart.x)
    const height = Math.abs(pos.y - drawStart.y)
    const x = Math.min(drawStart.x, pos.x)
    const y = Math.min(drawStart.y, pos.y)

    setCurrentBox({ x, y, width, height })
    drawAnnotations()
  }

  const handleMouseUp = (e) => {
    if (!isDrawing || !drawStart) return

    const pos = getMousePos(e)
    const width = Math.abs(pos.x - drawStart.x)
    const height = Math.abs(pos.y - drawStart.y)
    const x = Math.min(drawStart.x, pos.x)
    const y = Math.min(drawStart.y, pos.y)

    if (width > 10 && height > 10) {
      const newAnnotation = {
        id: Date.now(),
        x,
        y,
        width,
        height,
        label: selectedClass || '',
        color: getColorForClass(selectedClass),
      }
      setAnnotations([...annotations, newAnnotation])
      setSelectedAnnotation(annotations.length)
    }

    setIsDrawing(false)
    setDrawStart(null)
    setCurrentBox(null)
  }

  const handleDelete = (index) => {
    setAnnotations(annotations.filter((_, i) => i !== index))
    setSelectedAnnotation(null)
  }

  const handleDuplicate = (index) => {
    const annotation = annotations[index]
    const duplicated = {
      ...annotation,
      id: Date.now(),
      x: annotation.x + 20,
      y: annotation.y + 20,
    }
    setAnnotations([...annotations, duplicated])
    setSelectedAnnotation(annotations.length)
  }

  const handleLabelChange = (index, label) => {
    const updated = annotations.map((ann, i) =>
      i === index ? { ...ann, label, color: getColorForClass(label) } : ann
    )
    setAnnotations(updated)
  }

  const handleAddLabel = () => {
    const trimmedLabel = newLabel.trim()
    if (trimmedLabel && !labels.includes(trimmedLabel)) {
      setLabels([...labels, trimmedLabel])
      setNewLabel('')
      setSelectedClass(trimmedLabel)
    }
  }

  const getColorForClass = (className) => {
    if (!className) return '#10b981'
    const index = labels.indexOf(className)
    if (index === -1) return '#10b981'
    return colors[index % colors.length]
  }

  const getClassCounts = () => {
    const counts = {}
    annotations.forEach(ann => {
      if (ann.label) {
        counts[ann.label] = (counts[ann.label] || 0) + 1
      }
    })
    return counts
  }

  const handleColorChange = (index, color) => {
    const updated = annotations.map((ann, i) =>
      i === index ? { ...ann, color } : ann
    )
    setAnnotations(updated)
  }

  const handleMoveBox = (index, deltaX, deltaY) => {
    const updated = annotations.map((ann, i) => {
      if (i === index) {
        return {
          ...ann,
          x: Math.max(0, ann.x + deltaX),
          y: Math.max(0, ann.y + deltaY),
        }
      }
      return ann
    })
    setAnnotations(updated)
  }

  const handleResizeBox = (index, handle, deltaX, deltaY) => {
    const updated = annotations.map((ann, i) => {
      if (i === index) {
        let newX = ann.x
        let newY = ann.y
        let newWidth = ann.width
        let newHeight = ann.height

        switch (handle) {
          case 'top-left':
            newX = Math.max(0, ann.x + deltaX)
            newY = Math.max(0, ann.y + deltaY)
            newWidth = ann.width - deltaX
            newHeight = ann.height - deltaY
            break
          case 'top-right':
            newY = Math.max(0, ann.y + deltaY)
            newWidth = ann.width + deltaX
            newHeight = ann.height - deltaY
            break
          case 'bottom-left':
            newX = Math.max(0, ann.x + deltaX)
            newWidth = ann.width - deltaX
            newHeight = ann.height + deltaY
            break
          case 'bottom-right':
            newWidth = ann.width + deltaX
            newHeight = ann.height + deltaY
            break
          default:
            break
        }

        return {
          ...ann,
          x: newX,
          y: newY,
          width: Math.max(10, newWidth),
          height: Math.max(10, newHeight),
        }
      }
      return ann
    })
    setAnnotations(updated)
  }

  const handleSave = () => {
    if (onSave) {
      onSave({
        dataset,
        image: imageFile,
        annotations,
        labels,
      })
    }
  }

  const colors = ['#10b981', '#3b82f6', '#ef4444', '#f59e0b', '#8b5cf6', '#ec4899']

  return (
    <div className="image-annotation-view">
      <div className="annotation-header">
        <div>
          <h1 className="page-title">Image Annotation - Object Detection</h1>
          <p className="context-info">
            Project: {project?.name} | Dataset: {dataset?.name}
          </p>
        </div>
        <div className="header-actions">
          <button
            className={`edit-toggle-btn ${isEditing ? 'active' : ''}`}
            onClick={() => setIsEditing(!isEditing)}
          >
            {isEditing ? '✓ Editing Mode' : '✏️ Edit Mode'}
          </button>
          <button className="btn-save" onClick={handleSave}>
            <span className="btn-icon">💾</span>
            <span>Save Annotations</span>
          </button>
        </div>
      </div>

      <div className="annotation-container">
        <div className="image-section">
          <div 
            className="image-container"
            ref={containerRef}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={() => {
              setIsDrawing(false)
              setCurrentBox(null)
            }}
          >
            {imageUrl && (
              <>
                <img
                  ref={imageRef}
                  src={imageUrl}
                  alt="Annotation target"
                  className="annotation-image"
                  draggable={false}
                  onLoad={() => {
                    // Redraw annotations when image loads
                    setTimeout(() => drawAnnotations(), 100)
                  }}
                />
                <canvas
                  ref={canvasRef}
                  className="annotation-canvas"
                  style={{ 
                    pointerEvents: isEditing ? 'auto' : 'none',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    zIndex: 10
                  }}
                />
              </>
            )}
            {!imageUrl && (
              <div className="no-image-placeholder">
                <p>No image loaded</p>
              </div>
            )}
          </div>
        </div>

        <div className="annotation-panel">
          <div className="panel-section">
            <h2>Annotation Tools</h2>
            <div className="tool-info">
              <p className="info-text">
                {isEditing 
                  ? 'Select a class, then click and drag to draw bounding boxes.'
                  : 'Enable Edit Mode to start annotating.'}
              </p>
            </div>
            {isEditing && (
              <div className="class-selector-section">
                <label className="class-selector-label">Select Class</label>
                <div className="class-selector-wrapper">
                  <select
                    className="class-selector"
                    value={selectedClass}
                    onChange={(e) => setSelectedClass(e.target.value)}
                  >
                    <option value="">-- Select Class --</option>
                    {labels.map((label) => (
                      <option key={label} value={label}>
                        {label}
                      </option>
                    ))}
                  </select>
                  <div className="class-count-badge">
                    {selectedClass && getClassCounts()[selectedClass] 
                      ? getClassCounts()[selectedClass] 
                      : 0}
                  </div>
                </div>
                <div className="create-class-group">
                  <input
                    type="text"
                    value={newLabel}
                    onChange={(e) => setNewLabel(e.target.value)}
                    placeholder="Create new class..."
                    className="create-class-input"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        handleAddLabel()
                      }
                    }}
                  />
                  <button className="btn-create-class" onClick={handleAddLabel}>
                    +
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="panel-section">
            <h3>Classes in Image</h3>
            <div className="classes-list">
              {Object.keys(getClassCounts()).length > 0 ? (
                Object.entries(getClassCounts()).map(([className, count]) => {
                  const classAnnotations = annotations.filter(ann => ann.label === className)
                  const firstAnnotation = classAnnotations[0]
                  return (
                    <div
                      key={className}
                      className={`class-item ${selectedAnnotation !== null && annotations[selectedAnnotation]?.label === className ? 'selected' : ''}`}
                      onClick={() => {
                        // Select first annotation of this class
                        const firstIndex = annotations.findIndex(ann => ann.label === className)
                        if (firstIndex !== -1) setSelectedAnnotation(firstIndex)
                      }}
                    >
                      <div className="class-item-header">
                        <div className="class-name-wrapper">
                          <div 
                            className="class-color-indicator"
                            style={{ backgroundColor: firstAnnotation?.color || getColorForClass(className) }}
                          />
                          <span className="class-name">{className}</span>
                        </div>
                        <span className="class-count">{count}</span>
                      </div>
                      <div className="class-item-actions">
                        <button
                          className="action-btn-small"
                          onClick={(e) => {
                            e.stopPropagation()
                            setSelectedClass(className)
                          }}
                          title="Select for new annotations"
                        >
                          Select
                        </button>
                        <button
                          className="action-btn-small delete"
                          onClick={(e) => {
                            e.stopPropagation()
                            if (window.confirm(`Delete all ${count} annotations of class "${className}"?`)) {
                              setAnnotations(annotations.filter(ann => ann.label !== className))
                              setSelectedAnnotation(null)
                            }
                          }}
                          title="Delete all"
                        >
                          🗑️
                        </button>
                      </div>
                    </div>
                  )
                })
              ) : (
                <div className="empty-annotations">
                  <p>No classes marked yet. Select a class and draw bounding boxes.</p>
                </div>
              )}
            </div>
            
            {annotations.length > 0 && (
              <div className="annotations-list-detailed">
                <h4>All Annotations ({annotations.length})</h4>
                <div className="annotations-list-scroll">
                  {annotations.map((annotation, index) => (
                    <div
                      key={annotation.id}
                      className={`annotation-item-small ${selectedAnnotation === index ? 'selected' : ''}`}
                      onClick={() => setSelectedAnnotation(index)}
                    >
                      <span className="annotation-label-small">{annotation.label || 'Unlabeled'}</span>
                      <div className="annotation-item-actions-small">
                        <button
                          className="action-btn-tiny"
                          onClick={(e) => {
                            e.stopPropagation()
                            handleDuplicate(index)
                          }}
                          title="Duplicate"
                        >
                          📋
                        </button>
                        <button
                          className="action-btn-tiny delete"
                          onClick={(e) => {
                            e.stopPropagation()
                            handleDelete(index)
                          }}
                          title="Delete"
                        >
                          🗑️
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="panel-section">
            <h3>Available Classes</h3>
            <div className="labels-manager">
              <div className="labels-list">
                {labels.map((label) => {
                  const count = getClassCounts()[label] || 0
                  return (
                    <div 
                      key={label} 
                      className={`label-tag ${selectedClass === label ? 'active' : ''}`}
                      onClick={() => setSelectedClass(label)}
                    >
                      <span className="label-name">{label}</span>
                      {count > 0 && <span className="label-count-badge">{count}</span>}
                      <button
                        className="label-remove"
                        onClick={(e) => {
                          e.stopPropagation()
                          if (window.confirm(`Remove class "${label}"? This will not delete annotations.`)) {
                            setLabels(labels.filter(l => l !== label))
                            if (selectedClass === label) setSelectedClass('')
                          }
                        }}
                      >
                        ×
                      </button>
                    </div>
                  )
                })}
                {labels.length === 0 && (
                  <p className="no-labels">No classes created yet. Create a class to start annotating.</p>
                )}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default ImageAnnotationView

