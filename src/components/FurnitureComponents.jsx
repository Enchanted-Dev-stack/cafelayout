import React from 'react'

// Table Round: 80x80 (2x2 grid)
export const TableRound = ({ width, height, glow }) => (
    <svg width="100%" height="100%" viewBox="0 0 80 80" style={{ overflow: 'visible' }}>
        {glow && <circle cx="40" cy="40" r="39" fill="rgba(255, 200, 100, 0.5)" filter="blur(10px)" />}
        <circle cx="40" cy="40" r="39" fill="#8D6E63" stroke="#5D4037" strokeWidth="2" />
        <circle cx="40" cy="40" r="30" fill="none" stroke="#6D4C41" strokeWidth="1" strokeDasharray="5,5" />
        <path d="M40 2 L40 10 M78 40 L70 40 M40 78 L40 70 M2 40 L10 40" stroke="#6D4C41" strokeWidth="2" opacity="0.5" />
    </svg>
)

// Table Rect: 120x80 (3x2 grid) - perfectly centered
export const TableRect = ({ width, height, glow }) => (
    <svg width="100%" height="100%" viewBox="0 0 120 80" style={{ overflow: 'visible' }}>
        {glow && <rect x="0" y="0" width="120" height="80" rx="4" fill="rgba(255, 200, 100, 0.5)" filter="blur(10px)" />}
        <rect x="2" y="2" width="116" height="76" rx="4" fill="#8D6E63" stroke="#5D4037" strokeWidth="2" />
        <line x1="10" y1="2" x2="10" y2="78" stroke="#6D4C41" strokeWidth="1" opacity="0.3" />
        <line x1="30" y1="2" x2="30" y2="78" stroke="#6D4C41" strokeWidth="1" opacity="0.3" />
        <line x1="50" y1="2" x2="50" y2="78" stroke="#6D4C41" strokeWidth="1" opacity="0.3" />
        <line x1="70" y1="2" x2="70" y2="78" stroke="#6D4C41" strokeWidth="1" opacity="0.3" />
        <line x1="90" y1="2" x2="90" y2="78" stroke="#6D4C41" strokeWidth="1" opacity="0.3" />
        <line x1="110" y1="2" x2="110" y2="78" stroke="#6D4C41" strokeWidth="1" opacity="0.3" />
    </svg>
)

// Chair: 40x40 (1x1 grid)
export const Chair = ({ width, height }) => (
    <svg width="100%" height="100%" viewBox="0 0 40 40">
        <rect x="8" y="5" width="24" height="24" rx="4" fill="#BDBDBD" /> {/* Seat */}
        <path d="M5 32 Q 20 42 35 32 L 35 35 Q 20 40 5 35 Z" fill="#757575" stroke="#424242" strokeWidth="2" /> {/* Backrest */}
    </svg>
)

// Sofa: 120x80 (3x2 grid)
export const Sofa = ({ width, height }) => (
    <svg width="100%" height="100%" viewBox="0 0 120 80">
        {/* Adjusted to y=5 for better gap consistency */}
        <rect x="2" y="5" width="116" height="70" rx="8" fill="#D7CCC8" stroke="#8D6E63" strokeWidth="2" />
        <rect x="5" y="8" width="110" height="15" rx="4" fill="#A1887F" />
        <rect x="5" y="25" width="15" height="45" rx="4" fill="#A1887F" />
        <rect x="100" y="25" width="15" height="45" rx="4" fill="#A1887F" />
        <rect x="25" y="28" width="35" height="40" rx="2" fill="#EFEBE9" stroke="#D7CCC8" />
        <rect x="62" y="28" width="35" height="40" rx="2" fill="#EFEBE9" stroke="#D7CCC8" />
    </svg>
)

// Table Square: 80x80 (4 People)
export const TableSquare = ({ width, height, glow }) => (
    <svg width="100%" height="100%" viewBox="0 0 80 80" style={{ overflow: 'visible' }}>
        {glow && <rect x="0" y="0" width="80" height="80" rx="4" fill="rgba(255, 200, 100, 0.5)" filter="blur(10px)" />}
        <rect x="2" y="2" width="76" height="76" rx="4" fill="#8D6E63" stroke="#5D4037" strokeWidth="2" />
        {/* Center detail */}
        <rect x="30" y="30" width="20" height="20" fill="#6D4C41" stroke="#5D4037" strokeWidth="1" />
    </svg>
)

// Table Small: 60x60 (2 People)
export const TableSmall = ({ width, height, glow }) => (
    <svg width="100%" height="100%" viewBox="0 0 60 60" style={{ overflow: 'visible' }}>
        {glow && <circle cx="30" cy="30" r="29" fill="rgba(255, 200, 100, 0.5)" filter="blur(10px)" />}
        <circle cx="30" cy="30" r="29" fill="#8D6E63" stroke="#5D4037" strokeWidth="2" />
        <circle cx="30" cy="30" r="24" fill="none" stroke="#6D4C41" strokeWidth="1" strokeDasharray="4,4" />
    </svg>
)

// Semi-Circular Sofa (Redesigned)
export const SofaRound = ({ width, height }) => (
    <svg width="100%" height="100%" viewBox="0 0 100 60">
        {/* Body Base */}
        <path d="M 10 50 A 50 40 0 0 1 90 50 L 80 50 A 40 30 0 0 0 20 50 Z" fill="#D7CCC8" stroke="#8D6E63" strokeWidth="2" />
        {/* Backrest Cushions - 3 segments */}
        <path d="M 5 50 Q 20 0 50 0 L 50 10 Q 25 10 15 50 Z" fill="#A1887F" stroke="#795548" />
        <path d="M 50 0 Q 80 0 95 50 L 85 50 Q 75 10 50 10 Z" fill="#A1887F" stroke="#795548" />
        {/* Seat divider */}
        <line x1="50" y1="20" x2="50" y2="50" stroke="#BCAAA4" strokeWidth="1" />
    </svg>
)

// Armchair (Single Sofa)
export const ChairArm = ({ width, height }) => (
    <svg width="100%" height="100%" viewBox="0 0 50 50">
        <rect x="2" y="5" width="46" height="40" rx="8" fill="#D7CCC8" stroke="#8D6E63" strokeWidth="2" />
        {/* Backrest */}
        <rect x="5" y="35" width="40" height="8" rx="4" fill="#A1887F" />
        {/* Arms */}
        <rect x="5" y="5" width="8" height="30" rx="3" fill="#A1887F" />
        <rect x="37" y="5" width="8" height="30" rx="3" fill="#A1887F" />
        {/* Seat */}
        <rect x="13" y="5" width="24" height="30" rx="2" fill="#EFEBE9" />
    </svg>
)

export const Counter = ({ width, height }) => (
    <svg width="100%" height="100%" viewBox="0 0 200 80">
        <rect x="2" y="10" width="196" height="60" fill="#424242" stroke="#212121" strokeWidth="2" />
        <rect x="2" y="10" width="196" height="20" fill="#616161" />
        <rect x="140" y="40" width="30" height="20" fill="#212121" rx="2" />
        <rect x="145" y="45" width="20" height="10" fill="#333" />
    </svg>
)

export const Wall = ({ width, height }) => (
    <svg width="100%" height="100%" preserveAspectRatio="none" viewBox="0 0 100 20">
        <rect x="0" y="0" width="100" height="20" fill="#546E7A" stroke="#37474F" strokeWidth="2" />
        <defs>
            <pattern id="hatch" patternUnits="userSpaceOnUse" width="10" height="10" patternTransform="rotate(45)">
                <line x1="0" y1="0" x2="0" y2="10" stroke="#37474F" strokeWidth="2" />
            </pattern>
        </defs>
        <rect x="0" y="0" width="100" height="20" fill="url(#hatch)" fillOpacity="0.3" />
    </svg>
)

export const Door = ({ width, height }) => (
    <svg width="100%" height="100%" viewBox="0 0 80 80">
        <rect x="0" y="70" width="10" height="10" fill="#546E7A" />
        <rect x="70" y="70" width="10" height="10" fill="#546E7A" />
        <path d="M 10 70 A 60 60 0 0 1 70 10" fill="none" stroke="#90A4AE" strokeWidth="1" strokeDasharray="4,4" />
        <rect x="5" y="10" width="5" height="60" fill="#8D6E63" stroke="#5D4037" />
    </svg>
)

export const Window = ({ width, height }) => (
    <svg width="100%" height="100%" viewBox="0 0 100 20" preserveAspectRatio="none">
        <rect x="0" y="2" width="100" height="16" fill="#B0BEC5" stroke="#78909C" strokeWidth="2" />
        <line x1="0" y1="10" x2="100" y2="10" stroke="#E1F5FE" strokeWidth="4" />
    </svg>
)

export const Plant = ({ width, height }) => (
    <svg width="100%" height="100%" viewBox="0 0 40 40">
        <defs>
            <radialGradient id="leafGrad" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
                <stop offset="0%" stopColor="#66BB6A" />
                <stop offset="100%" stopColor="#2E7D32" />
            </radialGradient>
            <filter id="dropShadow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur in="SourceAlpha" stdDeviation="1" />
                <feOffset dx="1" dy="1" result="offsetblur" />
                <feComponentTransfer>
                    <feFuncA type="linear" slope="0.3" />
                </feComponentTransfer>
                <feMerge>
                    <feMergeNode />
                    <feMergeNode in="SourceGraphic" />
                </feMerge>
            </filter>
        </defs>
        {/* Pot */}
        <circle cx="20" cy="20" r="14" fill="rgba(0,0,0,0.2)" />
        <circle cx="20" cy="20" r="12" fill="#795548" stroke="#5D4037" strokeWidth="1" />
        <circle cx="20" cy="20" r="10" fill="#3E2723" />

        {/* Leaves - Rosette Pattern */}
        <g filter="url(#dropShadow)">
            {[0, 45, 90, 135, 180, 225, 270, 315].map(deg => (
                <ellipse
                    key={deg}
                    cx="20" cy="20" rx="8" ry="14"
                    fill="url(#leafGrad)"
                    transform={`rotate(${deg}, 20, 20) translate(0, -6)`}
                />
            ))}
            <circle cx="20" cy="20" r="3" fill="#81C784" />
        </g>
    </svg>
)

export const PlantLong = ({ width, height }) => (
    <svg width="100%" height="100%" viewBox="0 0 120 40" preserveAspectRatio="none">
        <defs>
            <linearGradient id="planterBody" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#455A64" />
                <stop offset="100%" stopColor="#263238" />
            </linearGradient>
            <linearGradient id="grassBlade" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="#1B5E20" />
                <stop offset="100%" stopColor="#81C784" />
            </linearGradient>
        </defs>

        {/* Shadow */}
        <rect x="4" y="10" width="112" height="28" rx="4" fill="rgba(0,0,0,0.3)" filter="blur(2px)" />

        {/* Planter Box */}
        <rect x="0" y="5" width="120" height="30" rx="3" fill="url(#planterBody)" stroke="#263238" strokeWidth="1" />
        <rect x="4" y="9" width="112" height="22" rx="1" fill="#3E2723" stroke="#1B1B1B" strokeWidth="0.5" />

        {/* Dense Grass Layers */}
        <g>
            {/* Back Layer */}
            {Array.from({ length: 20 }).map((_, i) => (
                <path key={`b-${i}`}
                    d={`M${6 + i * 5.5} 25 Q${4 + i * 5.5 + (i % 3 - 1) * 5} ${10 + (i % 2) * 5} ${6 + i * 5.5 + (i % 3 - 1) * 10} ${8}`}
                    stroke="#388E3C" strokeWidth="3" fill="none" strokeLinecap="round"
                />
            ))}
            {/* Front Layer - Random Highlights */}
            {Array.from({ length: 25 }).map((_, i) => (
                <path key={`f-${i}`}
                    d={`M${5 + i * 4.5} 28 Q${5 + i * 4.5 + (i % 2 ? 4 : -4)} ${15} ${5 + i * 4.5 + (i % 2 ? 8 : -8)} ${5 + (i % 3) * 2}`}
                    stroke="url(#grassBlade)" strokeWidth="2" fill="none" strokeLinecap="round"
                />
            ))}
        </g>
    </svg>
)

export const PlantBush = ({ width, height }) => (
    <svg width="100%" height="100%" viewBox="0 0 60 60">
        <defs>
            <radialGradient id="bushGrad" cx="30%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#66BB6A" />
                <stop offset="100%" stopColor="#2E7D32" />
            </radialGradient>
        </defs>
        {/* Shadow */}
        <circle cx="32" cy="32" r="26" fill="rgba(0,0,0,0.2)" filter="blur(2px)" />

        {/* Main Body */}
        <circle cx="30" cy="30" r="28" fill="#1B5E20" />

        {/* Leaf Tufts */}
        {[
            { cx: 20, cy: 20, r: 12 }, { cx: 40, cy: 20, r: 12 },
            { cx: 20, cy: 40, r: 12 }, { cx: 40, cy: 40, r: 12 },
            { cx: 30, cy: 15, r: 10 }, { cx: 30, cy: 45, r: 10 },
            { cx: 15, cy: 30, r: 10 }, { cx: 45, cy: 30, r: 10 },
            { cx: 30, cy: 30, r: 15 } // Center Top
        ].map((c, i) => (
            <circle key={i} cx={c.cx} cy={c.cy} r={c.r} fill="url(#bushGrad)" stroke="#1B5E20" strokeWidth="0.5" />
        ))}
    </svg>
)

export const PlantSpiky = ({ width, height }) => (
    <svg width="100%" height="100%" viewBox="0 0 40 40">
        <defs>
            <linearGradient id="spikeGrad" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="#2E7D32" />
                <stop offset="50%" stopColor="#43A047" />
                <stop offset="100%" stopColor="#C8E6C9" /> {/* Yellow/White Tip */}
            </linearGradient>
        </defs>

        <circle cx="20" cy="22" r="10" fill="rgba(0,0,0,0.3)" filter="blur(1px)" />
        <circle cx="20" cy="20" r="10" fill="#5D4037" stroke="#3E2723" strokeWidth="2" />
        <circle cx="20" cy="20" r="8" fill="#3E2723" />

        {/* Spikes */}
        <g transform="translate(20, 20)">
            {[0, 45, 90, 135, 180, 225, 270, 315].map(deg => (
                <path
                    key={deg}
                    d="M-2 0 L0 -16 L2 0 Z"
                    fill="url(#spikeGrad)"
                    transform={`rotate(${deg}) scale(${1 + Math.random() * 0.5})`}
                />
            ))}
            {/* Inner Ring */}
            {[22, 67, 112, 157, 202, 247, 292, 337].map(deg => (
                <path
                    key={deg}
                    d="M-1.5 0 L0 -12 L1.5 0 Z"
                    fill="#66BB6A"
                    transform={`rotate(${deg})`}
                />
            ))}
        </g>
    </svg>
)

export const Toilet = ({ width, height }) => (
    <svg width="100%" height="100%" viewBox="0 0 40 40">
        <rect x="2" y="2" width="36" height="12" rx="2" fill="#FFF" stroke="#CFD8DC" strokeWidth="2" />
        <ellipse cx="20" cy="24" rx="12" ry="14" fill="#FFF" stroke="#CFD8DC" strokeWidth="2" />
    </svg>
)

export const Sink = ({ width, height }) => (
    <svg width="100%" height="100%" viewBox="0 0 40 40">
        <rect x="2" y="2" width="36" height="36" rx="4" fill="#ECEFF1" stroke="#B0BEC5" strokeWidth="2" />
        <circle cx="20" cy="20" r="12" fill="#FFF" stroke="#B0BEC5" />
        <circle cx="20" cy="20" r="2" fill="#B0BEC5" />
        <rect x="18" y="2" width="4" height="8" fill="#90A4AE" />
    </svg>
)

export const Floor = ({ gridSize, name }) => (
    <div style={{ width: '100%', height: '100%', background: 'transparent', position: 'relative', overflow: 'hidden' }}>
        <svg width="100%" height="100%">
            <defs>
                <pattern id="floorGrid" width={gridSize || 40} height={gridSize || 40} patternUnits="userSpaceOnUse">
                    <path d={`M ${gridSize || 40} 0 L 0 0 0 ${gridSize || 40}`} fill="none" stroke="rgba(0,0,0,0.1)" strokeWidth="1" />
                </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#floorGrid)" />
            <rect width="100%" height="100%" fill="none" stroke="#555" strokeWidth="2" strokeDasharray="5,5" />
            {name && (
                <text x="5" y="20" fontSize="16" fontWeight="bold" fill="#333" style={{ pointerEvents: 'none' }}>
                    {name}
                </text>
            )}
        </svg>
    </div>
)

export const ASSETS = {
    // Furnishing
    table_round: { component: TableRound, label: 'Round Table', w: 80, h: 80 }, // 2x2
    table_rect: { component: TableRect, label: 'Dining Table', w: 120, h: 80 }, // 3x2
    table_sq_4: { component: TableSquare, label: 'Table (4)', w: 80, h: 80 },
    table_small_2: { component: TableSmall, label: 'Table (2)', w: 60, h: 60 },
    chair: { component: Chair, label: 'Chair', w: 40, h: 40 }, // 1x1
    sofa: { component: Sofa, label: 'Sofa', w: 120, h: 80 }, // 3x2
    sofa_round: { component: SofaRound, label: 'Curved Sofa', w: 100, h: 60 },
    chair_arm: { component: ChairArm, label: 'Armchair', w: 40, h: 40 },

    // Arch
    counter: { component: Counter, label: 'Service Counter', w: 200, h: 80 }, // 5x2
    wall: { component: Wall, label: 'Wall Segment', w: 160, h: 20 }, // 4x0.5
    door: { component: Door, label: 'Swing Door', w: 80, h: 80 }, // 2x2
    window: { component: Window, label: 'Window', w: 120, h: 20 }, // 3x0.5
    floor: { component: Floor, label: 'Floor Grid', w: 400, h: 400, resizable: true },

    // Amenities / Decor
    plant: { component: Plant, label: 'Small Plant', w: 40, h: 40 }, // 1x1
    plant_long: { component: PlantLong, label: 'Grass Div.', w: 120, h: 40 }, // 3x1
    plant_bush: { component: PlantBush, label: 'Large Bush', w: 60, h: 60 }, // 1.5x1.5 (approx grid)
    plant_spiky: { component: PlantSpiky, label: 'Spiky Plant', w: 40, h: 40 }, // 1x1
    toilet: { component: Toilet, label: 'Restroom WC', w: 40, h: 40 }, // 1x1
    sink: { component: Sink, label: 'Wash Basin', w: 40, h: 40 } // 1x1
}

export const TEXTURES = {
    tiles: "repeating-linear-gradient(45deg, #e5e5e5 0px, #e5e5e5 2px, #f5f5f5 2px, #f5f5f5 40px)",
    wood: "repeating-linear-gradient(90deg, #5D4037 0px, #5D4037 20px, #4E342E 20px, #4E342E 40px)",
    concrete: "linear-gradient(#d6d3d1 2px, transparent 2px), linear-gradient(90deg, #d6d3d1 2px, transparent 2px), linear-gradient(rgba(214,211,209,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(214,211,209,0.3) 1px, transparent 1px)"
}


