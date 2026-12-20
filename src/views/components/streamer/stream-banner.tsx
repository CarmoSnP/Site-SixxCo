import { ISOTIPO, hexPath, placePiece, roundedPolygon } from '@/app/lib/hex-path'

// Code version of idv/BannerSixxDMs.jpg. Every part is its own <g data-part> so it can be animated later.
// Coordinates live in a 1360×480 viewBox; all shapes sit fully inside it (no cropped artwork).

const W = 1360
const H = 480
const YELLOW = '#f4f854'

// The metal isotipo: real mark geometry, scaled, tilted and placed. Drawn back to front.
const CLUSTER = { x: 875, y: 228, scale: 0.5, rot: -10 } // scale 0.5 keeps the whole cluster (with thickness) inside the 480px height
const ORDER = ['top', 'left', 'right', 'bottom'] as const
const DEPTH = 22 // extrusion layers of each metal piece
const EXTRUDE = { x: -0.5, y: 1 } // direction the thickness shows (down-left, like the render)

const MARK = { x: 1268, y: 78, scale: 0.085 } // small dark isotipo, top right

const RINGS = [
  { id: 'ring-back', x: 240, y: 245, r: 185, stroke: 74 },
  { id: 'ring-front', x: 545, y: 250, r: 160, stroke: 64 },
]

const gray = (t: number) => {
  const v = Math.round(28 + t * 70) // near-black at the back → #626262 next to the face
  return `rgb(${v},${v},${v})`
}

function MetalPiece({ id, d }: { id: string, d: string }) {
  return (
    <g data-part={`piece-${id}`}>
      {Array.from({ length: DEPTH }, (_, i) => {
        const k = DEPTH - i
        return <path key={k} d={d} transform={`translate(${EXTRUDE.x * k} ${EXTRUDE.y * k})`} fill={gray(i / DEPTH)} />
      })}
      <path d={d} fill="url(#sb-metal)" />
      <path d={d} fill="#5a5a5a" filter="url(#sb-brushed)" opacity=".5" style={{ mixBlendMode: 'multiply' }} />
      <path d={d} fill="url(#sb-sheen)" />
      <path d={d} fill="none" stroke="#fff" strokeOpacity=".85" strokeWidth="2" />
    </g>
  )
}

export function StreamBanner({ className }: { className?: string }) {
  const piece = (id: typeof ORDER[number], { x, y, scale, rot }: { x: number, y: number, scale: number, rot: number }) =>
    roundedPolygon(placePiece(ISOTIPO.pieces[id], scale, rot, x, y), ISOTIPO.corner * scale)

  return (
    <svg className={className} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Símbolo da Sixx em hexágonos de metal escovado sobre contornos amarelos">
      <defs>
        <linearGradient id="sb-ring" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={YELLOW} />
          <stop offset=".6" stopColor={YELLOW} />
          <stop offset="1" stopColor={YELLOW} stopOpacity=".25" />
        </linearGradient>
        <linearGradient id="sb-metal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fdfdfd" />
          <stop offset=".28" stopColor="#9a9a9a" />
          <stop offset=".5" stopColor="#efefef" />
          <stop offset=".76" stopColor="#7c7c7c" />
          <stop offset="1" stopColor="#d2d2d2" />
        </linearGradient>
        <radialGradient id="sb-sheen" cx=".35" cy=".3" r=".6">
          <stop offset="0" stopColor="#fff" stopOpacity=".5" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <filter id="sb-brushed" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".9 .018" numOctaves="2" seed="7" />
          <feColorMatrix type="saturate" values="0" />
          <feComposite in2="SourceGraphic" operator="in" />
        </filter>
        <filter id="sb-shadow" x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="-6" dy="22" stdDeviation="18" floodColor="#000" floodOpacity=".25" />
        </filter>
      </defs>

      <rect data-part="background" width={W} height={H} fill="#f1f1f1" />

      <g data-part="lines" stroke={YELLOW} strokeWidth="3" strokeLinecap="round">
        <line x1="70" y1="18" x2="700" y2="150" />
        <line x1="380" y1="462" x2="760" y2="335" />
      </g>

      <g data-part="rings" fill="none" stroke="url(#sb-ring)">
        {RINGS.map(ring => (
          <path key={ring.id} data-part={ring.id} d={hexPath(ring.x, ring.y, ring.r, 15, 0.24)} strokeWidth={ring.stroke} strokeLinejoin="round" />
        ))}
      </g>

      <g data-part="pieces" filter="url(#sb-shadow)">
        {ORDER.map(id => <MetalPiece key={id} id={id} d={piece(id, CLUSTER)} />)}
      </g>

      <g data-part="mark" fill="#2b2b2b">
        {ORDER.map(id => <path key={id} d={piece(id, { ...MARK, rot: 0 })} />)}
      </g>

      <g data-part="signature" transform="rotate(-7 1205 400)">
        <text x="1205" y="408" textAnchor="middle" className="font-hand" fontSize="34" fill="#2f2f2f">Deivid Marinho</text>
        <path d="M1078 430 C1150 412 1250 418 1330 398" fill="none" stroke="#2f2f2f" strokeWidth="2.5" strokeLinecap="round" />
      </g>
    </svg>
  )
}
