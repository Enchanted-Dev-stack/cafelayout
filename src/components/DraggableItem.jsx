import React, { useRef } from 'react'
import Draggable from 'react-draggable'
import { ASSETS } from './FurnitureComponents'

export default function DraggableItem({ item, isSelected, gridSize, scale, onStop, onSelect, onResizeStart, nightMode, disabled }) {
    const nodeRef = useRef(null)
    const asset = ASSETS[item.type]
    const Component = asset.component // Get the SVG Component

    // Use dynamic sizing if preserved in item
    // Apply scale to dimensions
    const width = (item.w || asset.w) * scale
    const height = (item.h || asset.h) * scale

    // Resize Handle Style Generator
    const handleStyle = (pos) => ({
        position: 'absolute',
        width: '12px',
        height: '12px',
        backgroundColor: '#2196F3',
        border: '1px solid white',
        borderRadius: '50%',
        zIndex: 100,
        cursor: pos === 'nw' || pos === 'se' ? 'nwse-resize' : 'nesw-resize',
        ...pos === 'nw' ? { top: -6, left: -6 } : {},
        ...pos === 'ne' ? { top: -6, right: -6 } : {},
        ...pos === 'sw' ? { bottom: -6, left: -6 } : {},
        ...pos === 'se' ? { bottom: -6, right: -6 } : {},
    })

    return (
        <Draggable
            nodeRef={nodeRef}
            // Apply scale to position
            position={{ x: item.x * scale, y: item.y * scale }}
            onStop={(e, d) => onStop(e, d, item.id)}
            grid={[gridSize, gridSize]}
            bounds="parent"
            cancel=".resize-handle" // Prevent dragging when clicking resize handles
            disabled={disabled} // Disabled while drawing walls
        >
            <div
                ref={nodeRef}
                className={`placed-item ${isSelected ? 'selected' : ''}`}
                style={{
                    zIndex: item.zIndex,
                    width: width,
                    height: height,
                    position: 'absolute',
                }}
                onMouseDown={(e) => {
                    if (!disabled) onSelect(e, item.id);
                }}
            >
                <div style={{
                    width: '100%',
                    height: '100%',
                    transform: `rotate(${item.rotation}deg) scale(${item.scale})`,
                    transformOrigin: 'center center',
                    pointerEvents: 'none',
                    display: 'block',
                    position: 'relative'
                }}>
                    <Component width="100%" height="100%" glow={nightMode} gridSize={gridSize} name={item.name} />
                </div>

                {/* Resize Handles */}
                {isSelected && asset.resizable && (
                    <>
                        <div className="resize-handle" style={handleStyle('nw')} onMouseDown={(e) => onResizeStart(e, item.id, 'nw')} />
                        <div className="resize-handle" style={handleStyle('ne')} onMouseDown={(e) => onResizeStart(e, item.id, 'ne')} />
                        <div className="resize-handle" style={handleStyle('sw')} onMouseDown={(e) => onResizeStart(e, item.id, 'sw')} />
                        <div className="resize-handle" style={handleStyle('se')} onMouseDown={(e) => onResizeStart(e, item.id, 'se')} />
                    </>
                )}
            </div>
        </Draggable>
    )
}
