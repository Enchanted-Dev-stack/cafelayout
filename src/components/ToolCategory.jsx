import React, { useState } from 'react'
import { ChevronDown, MoreHorizontal } from 'lucide-react'
import DraggableTemplate from './DraggableTemplate'

export default function ToolCategory({ title, icon: Icon, items, onDragStart }) {
    const [showAll, setShowAll] = useState(false) // Show All vs Limit

    const toggleShowAll = () => setShowAll(!showAll)

    const LIMIT = 3
    const hasMore = items.length > LIMIT

    // If showing all, use full list. 
    // If not, slice to LIMIT.
    const visibleItems = showAll ? items : items.slice(0, LIMIT)

    return (
        <div className="tools-category">
            <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                {Icon && <Icon size={14} />} {title}
            </h2>

            <div className="tools-grid">
                {visibleItems.map(type => (
                    <DraggableTemplate key={type} type={type} onDragStart={onDragStart} />
                ))}

                {/* Show "More" button if we have more items and are NOT showing all */}
                {hasMore && !showAll && (
                    <div
                        className="draggable-template more-btn"
                        onClick={toggleShowAll}
                        style={{ cursor: 'pointer', border: '1px dashed var(--border-color)' }}
                    >
                        <div style={{ width: 60, height: 40, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                            <MoreHorizontal size={24} color="#a8a29e" />
                        </div>
                        <span>+{items.length - LIMIT} More</span>
                    </div>
                )}

                {/* Optional: Show Less button at the end if we are showing all */}
                {showAll && hasMore && (
                    <div
                        className="draggable-template more-btn"
                        onClick={toggleShowAll}
                        style={{ cursor: 'pointer', border: '1px dashed var(--border-color)', opacity: 0.7 }}
                    >
                        <div style={{ width: 60, height: 40, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                            <ChevronDown size={24} color="#a8a29e" style={{ transform: 'rotate(180deg)' }} />
                        </div>
                        <span>Show Less</span>
                    </div>
                )}
            </div>
        </div>
    )
}
