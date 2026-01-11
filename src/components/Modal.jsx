import React, { useState, useRef, useEffect } from 'react'
import '../index.css'

export default function Modal({ type, title, message, defaultValue, onConfirm, onCancel }) {
    const [inputValue, setInputValue] = useState(defaultValue || '')

    // Auto-focus input
    const inputRef = useRef(null)
    useEffect(() => {
        if (type === 'input' && inputRef.current) {
            inputRef.current.select()
        }
    }, [type])

    const handleConfirm = () => {
        if (type === 'input') onConfirm(inputValue)
        else onConfirm()
    }

    return (
        <div className="modal-overlay" onClick={onCancel}>
            <div
                className={`modal-content ${type !== 'confirm' ? 'glow' : ''}`}
                onClick={e => e.stopPropagation()}
            >
                <div className="modal-header">
                    <h3>{title}</h3>
                </div>
                <div className="modal-body">
                    <p>{message}</p>
                    {type === 'input' && (
                        <div style={{ marginTop: '1rem' }}>
                            <input
                                ref={inputRef}
                                className="modal-input"
                                value={inputValue}
                                onChange={e => setInputValue(e.target.value)}
                                onKeyDown={e => e.key === 'Enter' && handleConfirm()}
                            />
                        </div>
                    )}
                </div>
                <div className="modal-footer">
                    <button className="btn-secondary" onClick={onCancel}>
                        {type === 'message' ? 'Close' : 'Cancel'}
                    </button>

                    {type !== 'message' && (
                        <button className="btn-primary" onClick={handleConfirm}>
                            {type === 'confirm' ? 'Confirm' : 'Save'}
                        </button>
                    )}
                </div>
            </div>
        </div>
    )
}
