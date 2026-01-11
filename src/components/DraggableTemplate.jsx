import React from 'react'
import { ASSETS } from './FurnitureComponents'

export default function DraggableTemplate({ type, onDragStart }) {
    const asset = ASSETS[type]
    const Component = asset.component

    return (
        <div
            className="draggable-template"
            draggable
            onDragStart={(e) => onDragStart(e, type)}
        >
            <div style={{ width: 60, height: 40, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <Component width="100%" height="100%" />
            </div>
            <span>{asset.label}</span>
            <div className="hover-indicator"></div>
        </div>
    )
}
