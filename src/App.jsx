import React, { useState, useRef, useEffect } from 'react'
import {
  Trash2, RotateCw, ZoomIn, Save, Grid, X,
  Sun, Moon, Layers, Palette, Move, Briefcase, Coffee
} from 'lucide-react'

// Imported Components
import { ASSETS, TEXTURES } from './components/FurnitureComponents'
import Modal from './components/Modal'
import DraggableTemplate from './components/DraggableTemplate'
import DraggableItem from './components/DraggableItem'
import ToolCategory from './components/ToolCategory'

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) { return { hasError: true, error }; }
  componentDidCatch(error, errorInfo) { console.error("Uncaught error:", error, errorInfo); }
  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '2rem', color: '#fff', background: '#333' }}>
          <h1>App Error</h1>
          <button onClick={() => window.location.reload()}>Reload</button>
        </div>
      );
    }
    return this.props.children;
  }
}

const BASE_GRID_SIZE = 40

export default function AppWrapper() {
  return (
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  )
}

function App() {
  const [items, setItems] = useState([])
  const [selectedId, setSelectedId] = useState(null)
  const [gridSize, setGridSize] = useState(40)
  const [nextZIndex, setNextZIndex] = useState(100)

  // Environment State
  const [nightMode, setNightMode] = useState(false)
  const [floorTexture, setFloorTexture] = useState('concrete')
  const [floorColor, setFloorColor] = useState('#f5f5f4')

  // --- Drawing State ---
  const [interactionMode, setInteractionMode] = useState('select') // 'select' | 'wall'
  const [drawingStart, setDrawingStart] = useState(null)
  const [drawingCurrent, setDrawingCurrent] = useState(null)
  const [clipboard, setClipboard] = useState(null)

  // --- Modal State ---
  const [modal, setModal] = useState({
    isOpen: false,
    type: 'input', // 'input' | 'confirm' | 'message'
    title: '',
    message: '',
    defaultValue: '',
    onConfirm: () => { },
    onCancel: () => { }
  })

  // --- Recent Projects State ---
  const [recentProjects, setRecentProjects] = useState(() => {
    try {
      const saved = localStorage.getItem('recentProjects')
      return saved ? JSON.parse(saved) : []
    } catch (e) {
      console.error("Failed to load recent projects", e)
      return []
    }
  })

  // Save recent projects whenever they change
  useEffect(() => {
    localStorage.setItem('recentProjects', JSON.stringify(recentProjects))
  }, [recentProjects])

  const floorPlanRef = useRef(null)

  const scale = gridSize / BASE_GRID_SIZE

  // --- Handlers ---

  const handleDragStart = (e, type) => {
    e.dataTransfer.setData('type', type)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    const type = e.dataTransfer.getData('type')
    console.log('Drop Type:', type)
    console.log('ASSETS keys:', Object.keys(ASSETS))

    if (!type || !ASSETS[type]) {
      console.error('Drop ignored: Invalid type or missing asset for', type)
      return
    }

    const rect = floorPlanRef.current.getBoundingClientRect()
    // Center drop logic in Base Pixels
    // x = (ScreenX - Offset) / Scale
    const x = (e.clientX - rect.left) / scale - (ASSETS[type].w / 2)
    const y = (e.clientY - rect.top) / scale - (ASSETS[type].h / 2)

    console.log('Dropping at:', x, y)

    const isFloor = type === 'floor'
    const newItem = {
      id: Date.now().toString(),
      type,
      x: snapToGrid(x),
      y: snapToGrid(y),
      rotation: 0,
      scale: 1,
      zIndex: isFloor ? 1 : nextZIndex
    }

    // Safety check for size
    if (isFloor && (!newItem.w && !ASSETS[type].w)) {
      console.warn("Floor has no width!")
    }

    if (!isFloor) setNextZIndex(prev => prev + 1)
    setItems(prev => [...prev, newItem])
    setSelectedId(newItem.id)
    setInteractionMode('select')
  }

  const snapToGrid = (val) => {
    // Snap to Grid is tricky.
    // If gridSize=80 (Scale 2), we want to snap to nearest 80 screen pixels.
    // In Model units, 80 screen pixels = 40 model pixels.
    // So we just snap to BASE_GRID_SIZE (40) in Model units.
    const snap = BASE_GRID_SIZE
    return Math.round(val / snap) * snap
  }

  // --- RESIZING STATE ---
  const [resizing, setResizing] = useState(null)

  const handleResizeStart = (e, id, handle) => {
    e.stopPropagation()
    const item = items.find(i => i.id === id)
    if (!item) return

    setResizing({
      id,
      handle,
      startX: e.clientX,
      startY: e.clientY,
      startW: item.w || ASSETS[item.type].w,
      startH: item.h || ASSETS[item.type].h,
      startItemX: item.x,
      startItemY: item.y
    })
  }

  // --- WALL DRAWING LOGIC ---
  const getCanvasCoords = (e) => {
    const rect = floorPlanRef.current.getBoundingClientRect()
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    }
  }

  const handleMouseDown = (e) => {
    // Canvas Click
    if (interactionMode !== 'wall') return

    const coords = getCanvasCoords(e)
    const sx = snapToGrid(coords.x)
    const sy = snapToGrid(coords.y)

    setDrawingStart({ x: sx, y: sy })
    setDrawingCurrent({ x: sx, y: sy })
  }

  // --- RESIZE LOGIC via Global Window Listeners ---
  useEffect(() => {
    if (!resizing) return

    const handleWindowMove = (e) => {
      const dxScreen = e.clientX - resizing.startX
      const dyScreen = e.clientY - resizing.startY
      const dx = dxScreen / scale
      const dy = dyScreen / scale

      let newW = resizing.startW
      let newH = resizing.startH
      let newX = resizing.startItemX
      let newY = resizing.startItemY

      if (resizing.handle.includes('e')) newW = resizing.startW + dx
      if (resizing.handle.includes('w')) { newW = resizing.startW - dx; newX = resizing.startItemX + dx; }
      if (resizing.handle.includes('s')) newH = resizing.startH + dy
      if (resizing.handle.includes('n')) { newH = resizing.startH - dy; newY = resizing.startItemY + dy; }

      const minSize = 20
      newW = Math.max(minSize, newW)
      newH = Math.max(minSize, newH)

      if (resizing.handle.includes('w')) newX = (resizing.startItemX + resizing.startW) - newW
      if (resizing.handle.includes('n')) newY = (resizing.startItemY + resizing.startH) - newH

      setItems(prev => prev.map(i => i.id === resizing.id ? { ...i, w: newW, h: newH, x: newX, y: newY } : i))
    }

    const handleWindowUp = () => { setResizing(null) }

    window.addEventListener('mousemove', handleWindowMove)
    window.addEventListener('mouseup', handleWindowUp)
    return () => {
      window.removeEventListener('mousemove', handleWindowMove)
      window.removeEventListener('mouseup', handleWindowUp)
    }
  }, [resizing, scale])

  const handleMouseMove = (e) => {
    if (resizing) return // Let global listener handle it

    // 1. Resizing Logic
    if (resizing) {
      const dxScreen = e.clientX - resizing.startX
      const dyScreen = e.clientY - resizing.startY

      // Convert to Model Units
      const dx = dxScreen / scale
      const dy = dyScreen / scale

      let newW = resizing.startW
      let newH = resizing.startH
      let newX = resizing.startItemX
      let newY = resizing.startItemY

      if (resizing.handle.includes('e')) newW = resizing.startW + dx
      if (resizing.handle.includes('w')) {
        newW = resizing.startW - dx
        newX = resizing.startItemX + dx
      }
      if (resizing.handle.includes('s')) newH = resizing.startH + dy
      if (resizing.handle.includes('n')) {
        newH = resizing.startH - dy
        newY = resizing.startItemY + dy
      }

      // Snap sizes to grid (optional, but requested "adjustible from each corner" implies precision or grid)
      // Snap sizes: Remove strict snapping to allow smooth adjusting "according to need"
      // const snap = 20
      // newW = Math.round(newW / snap) * snap
      // newH = Math.round(newH / snap) * snap

      const minSize = 20
      newW = Math.max(minSize, newW)
      newH = Math.max(minSize, newH)
      // Do not snap X/Y here aggressively as it might drift, but newX is dependent on dx.
      // If we snap W, we should recalculate X for left-side handles to keep right side fixed?
      // For simplicity, let's just apply the raw calc then snap W/H.
      // Correct approach for 'w' handle: Right Edge = StartX + StartW. NewW = Snap(Dist). NewX = RightEdge - NewW.



      // Re-calculate X/Y if needed based on snapped Width/Height diff
      if (resizing.handle.includes('w')) {
        newX = (resizing.startItemX + resizing.startW) - newW
      }
      if (resizing.handle.includes('n')) {
        newY = (resizing.startItemY + resizing.startH) - newH
      }

      setItems(prev => prev.map(i => {
        if (i.id === resizing.id) {
          return { ...i, w: newW, h: newH, x: newX, y: newY }
        }
        return i
      }))
      return
    }

    // 2. Wall Drawing
    if (!drawingStart) return

    const coords = getCanvasCoords(e)
    // Snap current too
    setDrawingCurrent({
      x: snapToGrid(coords.x),
      y: snapToGrid(coords.y)
    })
  }

  const handleMouseUp = (e) => {
    if (resizing) {
      setResizing(null)
      return
    }

    if (!drawingStart) return

    const start = drawingStart
    const end = drawingCurrent

    // Calculate Wall Geometry (Screen Pixels)
    const dx = end.x - start.x
    const dy = end.y - start.y
    const lengthScreen = Math.hypot(dx, dy)

    // Check significant length
    if (lengthScreen > 10) {
      const angleRad = Math.atan2(dy, dx)
      const angleDeg = angleRad * (180 / Math.PI)

      const centerXScreen = start.x + dx / 2
      const centerYScreen = start.y + dy / 2

      // Convert to Model (Base) Coords
      const lengthModel = lengthScreen / scale
      const centerXModel = centerXScreen / scale
      const centerYModel = centerYScreen / scale

      // Model Width/Height
      const wallThickModel = 20 // Fixed thickness 20 model units

      const newItem = {
        id: Date.now().toString(),
        type: 'wall',
        x: centerXModel - (lengthModel / 2),
        y: centerYModel - (wallThickModel / 2),
        w: lengthModel,
        h: wallThickModel,
        rotation: angleDeg,
        scale: 1,
        zIndex: nextZIndex
      }

      setNextZIndex(prev => prev + 1)
      setItems(prev => [...prev, newItem])
      setSelectedId(newItem.id)
    }

    setDrawingStart(null)
    setDrawingCurrent(null)
    setInteractionMode('select')
  }

  // --- SMART SNAP LOGIC ---
  const applySmartSnap = (movedItem, newX, newY) => {
    // Only smart snap chairs/armchairs
    if (!['chair', 'chair_arm'].includes(movedItem.type)) return { x: newX, y: newY, rotation: movedItem.rotation }

    const itemAsset = ASSETS[movedItem.type]
    const itemRadius = itemAsset.w / 2

    let bestMatch = null
    let minDst = Infinity

    items.forEach(other => {
      if (other.id === movedItem.id) return

      // Support snapping to Round Table and Small Round Table
      if (['table_round', 'table_small_2'].includes(other.type)) {
        const tableAsset = ASSETS[other.type]

        // Calculate centers
        const tCx = other.x + (tableAsset.w / 2)
        const tCy = other.y + (tableAsset.h / 2)
        const cCx = newX + itemRadius
        const cCy = newY + itemRadius

        const dst = Math.hypot(tCx - cCx, tCy - cCy)

        if (dst < minDst) {
          minDst = dst
          bestMatch = { item: other, tCx, tCy, dst, tableW: tableAsset.w }
        }
      }
    })

    // Allow snap if within 120px range
    if (bestMatch && bestMatch.dst < 120) {
      // Snap Activated!
      // 1. Calculate angle from table center to chair center
      const angleRad = Math.atan2(newY + itemRadius - bestMatch.tCy, newX + itemRadius - bestMatch.tCx)

      // 2. Snap position to ideal radius (Table Radius + Chair Radius + Gap)
      const tableRadius = bestMatch.tableW / 2
      // Gap: 0.5 ensures tight fit but no overlapping stroke
      const gap = 0.5
      const R = tableRadius + itemRadius + gap

      const snapCx = bestMatch.tCx + Math.cos(angleRad) * R
      const snapCy = bestMatch.tCy + Math.sin(angleRad) * R

      // 3. Convert angle to degrees for rotation (face table)
      let angleDeg = angleRad * (180 / Math.PI) + 90 + 180

      return {
        x: snapCx - itemRadius,
        y: snapCy - itemRadius,
        rotation: angleDeg
      }
    }

    return { x: newX, y: newY, rotation: movedItem.rotation }
  }


  const handleItemStop = (e, data, id) => {
    // Normalize new screen position to Model (Base)
    const plainX = data.x / scale
    const plainY = data.y / scale

    // Find the item
    const item = items.find(i => i.id === id)
    if (!item) return

    // Calculate Delta (Movement in Model Units)
    const dx = plainX - item.x
    const dy = plainY - item.y

    // --- GROUP MOVE LOGIC (Floor Carrier) ---
    // If we moved a floor, move everything on top of it
    if (item.type === 'floor' && (Math.abs(dx) > 0.1 || Math.abs(dy) > 0.1)) {
      setItems(prev => prev.map(i => {
        // Update the floor itself
        if (i.id === id) {
          return { ...i, x: plainX, y: plainY }
        }

        // Check if 'i' is sitting on 'item' (the floor)
        // Simple AABB check: Is center of 'i' inside 'item'?
        // Note: Use 'item' (old pos) to check if it WAS on the floor before move?
        // Or use new pos? Usually users expect "What is selected moves".
        // If I drag a floor, I expect things *on it* to ride along.
        // Let's check intersection with the *Original* floor rect (before move).

        const iCx = i.x + (i.w || ASSETS[i.type].w) / 2
        const iCy = i.y + (i.h || ASSETS[i.type].h) / 2

        const fX = item.x
        const fY = item.y
        const fW = item.w || ASSETS[item.type].w
        const fH = item.h || ASSETS[item.type].h

        const isOnFloor = iCx > fX && iCx < fX + fW && iCy > fY && iCy < fY + fH

        if (isOnFloor && i.id !== id && i.type !== 'floor') {
          return { ...i, x: i.x + dx, y: i.y + dy }
        }

        return i
      }))
      setSelectedId(id)
      return
    }

    // Apply Smart Snap Calculation (Logic uses Base coords)
    const snapped = applySmartSnap(item, plainX, plainY)

    setItems(prev => prev.map(i => {
      if (i.id === id) {
        return { ...i, ...snapped }
      }
      return i
    }))

    setSelectedId(id)
  }

  const handleSelect = (e, id) => {
    if (interactionMode === 'wall') return
    // e.stopPropagation() // REMOVED to let bubbling happen naturally, but we handle logic carefully

    setSelectedId(id)

    // Only bring to front if NOT a floor
    const item = items.find(i => i.id === id)
    if (item && item.type === 'floor') return

    setItems(prev => prev.map(item => {
      if (item.id === id) return { ...item, zIndex: nextZIndex + 1 }
      return item
    }))
    setNextZIndex(prev => prev + 1)
  }

  const handleCanvasClick = (e) => {
    // Only deselect if clicking directly on the floor plan
    if (interactionMode === 'select' && e.target === floorPlanRef.current) setSelectedId(null)
  }

  const updateSelected = (updates) => {
    if (!selectedId) return
    setItems(prev => prev.map(item => {
      if (item.id === selectedId) return { ...item, ...updates }
      return item
    }))
  }

  // Quick Rotate Helper
  const rotateSelected = (deg) => {
    const item = items.find(i => i.id === selectedId)
    if (item) {
      const newRot = (item.rotation + deg) % 360
      updateSelected({ rotation: newRot })
    }
  }



  // --- Modal Helpers ---
  const openModal = (config) => {
    setModal({ isOpen: true, type: 'message', onConfirm: () => closeModal(), onCancel: () => closeModal(), ...config })
  }

  const closeModal = () => {
    setModal(prev => ({ ...prev, isOpen: false }))
  }

  // --- Project Management ---
  const handleSaveProject = () => {
    openModal({
      type: 'input',
      title: 'Save Project',
      message: 'Enter a name for your project:',
      defaultValue: `Project ${recentProjects.length + 1}`,
      onConfirm: (name) => {
        if (!name) return

        const newProject = {
          id: Date.now().toString(),
          name,
          date: new Date().toLocaleDateString(),
          items: items,
          nightMode,
          floorTexture,
          floorColor
        }

        setRecentProjects(prev => [newProject, ...prev])
        openModal({ type: 'message', title: 'Success', message: 'Project saved successfully!' })
      }
    })
  }

  const handleLoadProject = (project) => {
    const doLoad = () => {
      setItems(project.items || [])
      if (project.nightMode !== undefined) setNightMode(project.nightMode)
      if (project.floorTexture !== undefined) setFloorTexture(project.floorTexture)
      if (project.floorColor !== undefined) setFloorColor(project.floorColor)
      setSelectedId(null)
      closeModal() // Close modal after loading
    }

    if (items.length > 0) {
      openModal({
        type: 'confirm',
        title: 'Load Project?',
        message: `Load "${project.name}"? Unsaved changes will be lost.`,
        onConfirm: doLoad
      })
    } else {
      doLoad()
    }
  }

  const handleDeleteProject = (e, projectId) => {
    e.stopPropagation()
    openModal({
      type: 'confirm',
      title: 'Remove Project',
      message: 'Are you sure you want to remove this project from your history?',
      onConfirm: () => {
        setRecentProjects(prev => prev.filter(p => p.id !== projectId))
        closeModal() // Close modal after deleting
      }
    })
  }

  const handleDelete = () => {
    if (selectedId) {
      setItems(prev => prev.filter(i => i.id !== selectedId))
      setSelectedId(null)
    }
  }

  // --- Keyboard Shortcuts ---
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (modal.isOpen) {
        if (e.key === 'Escape') closeModal()
        return // Block other shortcuts if modal is open
      }


      // Ignore if typing in an input
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return

      const isCtrl = e.ctrlKey || e.metaKey

      // Delete / Backspace
      if (e.key === 'Delete' || e.key === 'Backspace') {
        handleDelete()
      }

      // Copy: Ctrl+C
      if (isCtrl && e.key === 'c') {
        if (selectedId) {
          const item = items.find(i => i.id === selectedId)
          if (item) setClipboard(item)
        }
      }

      // Paste: Ctrl+V
      if (isCtrl && e.key === 'v') {
        if (clipboard) {
          // Offset aligned to Grid (one grid step)
          const offset = 40 // BASE_GRID_SIZE (40)

          const newItem = {
            ...clipboard,
            id: Date.now().toString(),
            x: clipboard.x + offset,
            y: clipboard.y + offset,
            zIndex: nextZIndex
          }

          setNextZIndex(prev => prev + 1)
          setItems(prev => [...prev, newItem])
          setSelectedId(newItem.id)

          // "Power Duplicate": Update clipboard to this new pos so next paste continues the chain
          setClipboard({ ...newItem, x: newItem.x, y: newItem.y })
        }
      }

      // Save: Ctrl+S
      if (isCtrl && e.key === 's') {
        e.preventDefault()
        handleSaveProject()
      }
    }



    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [items, selectedId, clipboard, nextZIndex, recentProjects, nightMode, floorTexture, floorColor, modal])

  // --- Zoom with Wheel (Non-Passive for Ctrl+Wheel) ---
  useEffect(() => {
    const handleWheel = (e) => {
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault()
        const delta = e.deltaY * -0.1
        setGridSize(prev => {
          let newSize = prev + delta
          return Math.max(20, Math.min(200, newSize))
        })
      }
    }

    const el = floorPlanRef.current
    if (el) {
      el.addEventListener('wheel', handleWheel, { passive: false })
    }
    return () => {
      if (el) el.removeEventListener('wheel', handleWheel)
    }
  }, [])

  const selectedItem = items.find(i => i.id === selectedId)

  return (
    <div className="app-container">
      {/* Modal Layer */}
      {modal.isOpen && (
        <Modal
          type={modal.type}
          title={modal.title}
          message={modal.message}
          defaultValue={modal.defaultValue}
          onConfirm={modal.onConfirm}
          onCancel={closeModal}
        />
      )}

      {/* Sidebar Toolbelt */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <h1>Cafe Studio</h1>
          <p>2D Orthographic View</p>
        </div>

        {/* Recent Projects Section */}
        {recentProjects.length > 0 && (
          <div className="tools-category">
            <h2><Briefcase size={14} /> Recent Projects</h2>
            <div className="recent-projects-list">
              {recentProjects.slice(0, 5).map(project => ( // Show max 5 recent
                <div
                  key={project.id}
                  className="recent-project-item"
                  onClick={() => handleLoadProject(project)}
                  title={`Load ${project.name}`}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span className="project-name">{project.name}</span>
                    <button
                      className="icon-btn"
                      onClick={(e) => handleDeleteProject(e, project.id)}
                      style={{ padding: 2 }}
                    >
                      <X size={12} />
                    </button>
                  </div>
                  <span className="project-date">{project.date} • {project.items?.length || 0} items</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <ToolCategory
          title="Furnishing"
          icon={LayoutIcon}
          items={['table_rect', 'table_round', 'table_sq_4', 'table_small_2', 'chair', 'chair_arm', 'sofa', 'sofa_round']}
          onDragStart={handleDragStart}
        />

        <ToolCategory
          title="Essentials"
          icon={Coffee}
          items={['counter', 'toilet', 'sink', 'plant', 'plant_long', 'plant_bush', 'plant_spiky']}
          onDragStart={handleDragStart}
        />

        <div className="tools-category">
          <h2><Layers size={14} /> Structure</h2>

          {/* WALL DRAWING TOOL BUTTON */}
          <button
            className={`btn-tool-full ${interactionMode === 'wall' ? 'active' : ''}`}
            onClick={() => setInteractionMode(prev => prev === 'wall' ? 'select' : 'wall')}
            style={{
              marginBottom: '1rem',
              justifyContent: 'center',
              padding: '0.75rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              width: '100%',
              border: '1px solid #5d4037',
              borderRadius: '8px',
              background: interactionMode === 'wall' ? '#4CAF50' : '#3e2723',
              cursor: 'pointer',
              color: 'white',
              fontWeight: 'bold',
              transition: 'all 0.2s'
            }}
          >
            <Briefcase size={16} /> {interactionMode === 'wall' ? 'Drawing Active...' : 'Draw Wall Tool'}
          </button>

          <div className="tools-grid">
            {['floor', 'door', 'window'].map(type => (
              <DraggableTemplate key={type} type={type} onDragStart={handleDragStart} />
            ))}
          </div>
        </div>
      </aside>

      {/* Main Workspace */}
      <main className={`canvas-area ${nightMode ? 'night-mode' : ''}`}>
        <div className="toolbar-top">
          <div className="toolbar-group">
            <button
              className={`btn-icon-toggle ${!nightMode ? 'active' : ''}`}
              onClick={() => setNightMode(false)}
              title="Day Mode"
            >
              <Sun size={20} />
            </button>
            <button
              className={`btn-icon-toggle ${nightMode ? 'active' : ''}`}
              onClick={() => setNightMode(true)}
              title="Night Mode"
            >
              <Moon size={20} />
            </button>

            <div style={{ width: '1px', height: '20px', background: '#ccc', opacity: 0.3 }}></div>

            <button
              className="btn-icon-toggle"
              onClick={() => setFloorTexture(prev => prev === 'wood' ? 'concrete' : 'wood')}
              title="Switch Floor Material"
            >
              <Palette size={20} />
            </button>

            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              <Grid size={16} />
              <input
                type="range" min="20" max="100" value={gridSize}
                onChange={(e) => setGridSize(parseInt(e.target.value))}
                style={{ width: '80px' }}
              />
              {(gridSize / BASE_GRID_SIZE * 100).toFixed(0)}%
            </label>
          </div>

          <div className="toolbar-group">
            <div style={{ fontSize: '0.8em', color: '#888', marginRight: '1rem' }}>
              {interactionMode === 'wall' ?
                <span style={{ color: '#4CAF50', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Move size={14} /> Click & Drag to Draw Wall
                </span> :
                "Tip: Chairs auto-snap to Round Tables!"
              }
            </div>
            <button className="btn-secondary" onClick={handleSaveProject}>
              <Save size={18} /> Save
            </button>
            <button className="btn-secondary" onClick={() => setItems([])}>
              <Trash2 size={18} /> Clear
            </button>
          </div>
        </div>

        <div
          ref={floorPlanRef}
          className="floor-plan"
          style={{
            backgroundColor: floorTexture === 'wood' ? '#3e2723' : floorColor,
            backgroundImage: floorTexture === 'concrete' ? TEXTURES.concrete : 'none',
            backgroundSize: `${gridSize}px ${gridSize}px`,
            cursor: interactionMode === 'wall' ? 'crosshair' : 'default'
          }}
          onDragOver={e => e.preventDefault()}
          onDrop={handleDrop}
          onMouseDown={handleMouseDown}
          onMouseUp={handleMouseUp}
          onClick={handleCanvasClick}
        >
          {/* Floor Texture Overlay using CSS Patterns */}
          {floorTexture === 'wood' && (
            <div style={{
              position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
              backgroundImage: TEXTURES.wood,
              opacity: 0.5,
              pointerEvents: 'none'
            }} />
          )}

          {items.map(item => (
            <DraggableItem
              key={item.id}
              item={item}
              isSelected={selectedId === item.id}
              gridSize={gridSize}
              scale={scale} // Pass Zoom Scale
              onStop={handleItemStop}
              onSelect={handleSelect}
              onResizeStart={handleResizeStart}
              nightMode={nightMode}
              disabled={interactionMode === 'wall'}
            />
          ))}

          {/* Drawing Preview */}
          {drawingStart && drawingCurrent && (
            <div style={{
              position: 'absolute',
              left: 0, top: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 999
            }}>
              <svg width="100%" height="100%" style={{ overflow: 'visible' }}>
                {/* Guidance Line */}
                <line
                  x1={drawingStart.x} y1={drawingStart.y}
                  x2={drawingCurrent.x} y2={drawingCurrent.y}
                  stroke="#546E7A" strokeWidth="20" strokeOpacity="0.5" strokeLinecap="square"
                />
                <line
                  x1={drawingStart.x} y1={drawingStart.y}
                  x2={drawingCurrent.x} y2={drawingCurrent.y}
                  stroke="#FFF" strokeWidth="2" strokeDasharray="5,5"
                />
                {/* Length Label */}
                <g transform={`translate(${(drawingStart.x + drawingCurrent.x) / 2}, ${(drawingStart.y + drawingCurrent.y) / 2})`}>
                  <rect x="-30" y="-12" width="60" height="24" rx="4" fill="#000" fillOpacity="0.7" />
                  <text x="0" y="5" fill="#FFF" fontSize="12" textAnchor="middle">
                    {Math.round(Math.hypot(drawingCurrent.x - drawingStart.x, drawingCurrent.y - drawingStart.y))}px
                  </text>
                </g>
              </svg>
            </div>
          )}
        </div>
      </main>

      {/* Right Side Properties (Fixed) */}
      {selectedItem && (
        <aside className="properties-panel">
          <div className="panel-header">
            <h3>Properties</h3>
            <button className="icon-btn" onClick={() => setSelectedId(null)}>
              <X size={20} />
            </button>
          </div>

          <div className="control-group">
            <label>Direction & Orientation</label>
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
              <button className="btn-secondary" style={{ flex: 1 }} onClick={() => rotateSelected(90)}>
                <RotateCw size={14} /> +90°
              </button>
              <button className="btn-secondary" style={{ flex: 1 }} onClick={() => rotateSelected(-90)}>
                <RotateCw size={14} style={{ transform: 'scaleX(-1)' }} /> -90°
              </button>
            </div>

            <div className="range-wrap">
              <RotateCw size={16} color="#888" />
              <input
                type="range" min="0" max="360"
                value={selectedItem.rotation}
                onChange={(e) => updateSelected({ rotation: parseInt(e.target.value) })}
              />
              <span style={{ width: '30px', fontSize: '0.8em' }}>{Math.floor(selectedItem.rotation)}°</span>
            </div>
          </div>

          <div className="control-group">
            <label>Scale</label>
            <div className="range-wrap">
              <ZoomIn size={16} color="#888" />
              <input
                type="range" min="0.5" max="3" step="0.1"
                value={selectedItem.scale}
                onChange={(e) => updateSelected({ scale: parseFloat(e.target.value) })}
              />
              <span style={{ width: '30px', fontSize: '0.8em' }}>{selectedItem.scale}x</span>
            </div>
          </div>

          <div className="control-group" style={{ marginTop: '1rem', borderTop: '1px solid #eee', paddingTop: '1rem' }}>
            <label>Identity & Status</label>
            <div style={{ marginBottom: '1rem' }}>
              <label style={{ fontSize: '0.8rem', color: '#666', display: 'block', marginBottom: '4px' }}>Name / Label</label>
              <input
                type="text"
                value={selectedItem.name || ''}
                onChange={(e) => updateSelected({ name: e.target.value })}
                placeholder="e.g. Group A"
                style={{
                  width: '100%',
                  padding: '8px',
                  borderRadius: '4px',
                  border: '1px solid #ddd',
                  fontSize: '0.9rem'
                }}
              />
            </div>
          </div>

          <button className="btn-danger" onClick={handleDelete}>
            <Trash2 size={18} /> Delete Object
          </button>
        </aside>
      )}
    </div>
  )
}

function LayoutIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
      <line x1="3" y1="9" x2="21" y2="9"></line>
      <line x1="9" y1="21" x2="9" y2="9"></line>
    </svg>
  )
}
