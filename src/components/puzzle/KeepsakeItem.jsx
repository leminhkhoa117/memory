import { animate, motion as Motion, useMotionValue, useReducedMotion } from 'framer-motion'
import { useEffect, useRef } from 'react'
import KeepsakeShape from './KeepsakeShape'

// On a phone the two banks of pieces wrap around the top and bottom of the sheet.
const portraitSlots = [
  [0.18, 0.16], [0.5, 0.16], [0.82, 0.16], [0.13, 0.5],
  [0.87, 0.5], [0.18, 0.84], [0.5, 0.84], [0.82, 0.84],
]
const landscapeSlots = [
  [0.1, 0.26], [0.28, 0.26], [0.72, 0.26], [0.9, 0.26],
  [0.1, 0.74], [0.28, 0.74], [0.72, 0.74], [0.9, 0.74],
]

export default function KeepsakeItem({ piece, metrics, placed, hinted, boardRef, onTry }) {
  const { width, height, unit, portrait } = metrics
  const [left, top] = (portrait ? portraitSlots : landscapeSlots)[piece.slot]
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const dragged = useRef(false)
  const reduced = useReducedMotion()
  const homeX = width * left
  const homeY = height * top
  const targetX = width / 2 + (piece.x + piece.width / 2 - 80) * unit
  const targetY = height / 2 + (piece.y + piece.height / 2 - 100) * unit
  const pieceWidth = piece.width * unit
  const pieceHeight = piece.height * unit
  const buttonWidth = Math.max(44, pieceWidth)
  const buttonHeight = Math.max(44, pieceHeight)

  useEffect(() => {
    if (!placed) {
      x.jump(0)
      y.jump(0)
      return
    }
    const transition = reduced ? { duration: 0 } : { type: 'spring', stiffness: 350, damping: 30 }
    animate(x, targetX - homeX, transition)
    animate(y, targetY - homeY, transition)
  }, [x, y, homeX, homeY, placed, targetX, targetY, reduced])

  const tryPiece = () => {
    if (onTry(piece.id)) return
    const transition = { duration: reduced ? 0 : 0.28 }
    animate(x, 0, transition)
    animate(y, 0, transition)
  }

  return (
    <Motion.button
      type="button"
      className={`keepsake${placed ? ' keepsake--placed' : ''}${hinted ? ' keepsake--hinted' : ''}`}
      aria-label={piece.label}
      disabled={placed}
      style={{
        x, y, left: homeX - buttonWidth / 2, top: homeY - buttonHeight / 2,
        width: buttonWidth, height: buttonHeight,
      }}
      initial={false}
      animate={{ rotate: placed ? 0 : piece.tilt }}
      drag={!placed}
      dragConstraints={boardRef}
      dragElastic={0.03}
      dragMomentum={false}
      onPointerDown={() => { dragged.current = false }}
      onDragStart={() => { dragged.current = true }}
      onDragEnd={() => {
        const dx = x.get() + homeX - width / 2
        const dy = y.get() + homeY - height / 2
        if (Math.abs(dx) <= 112 * unit + 14 && Math.abs(dy) <= 130 * unit + 14) {
          tryPiece()
        } else {
          animate(x, 0, { duration: reduced ? 0 : 0.3 })
          animate(y, 0, { duration: reduced ? 0 : 0.3 })
        }
      }}
      onClick={event => {
        if (!dragged.current || event.detail === 0) tryPiece()
      }}
      whileDrag={{ scale: 1.07, rotate: 0, zIndex: 40 }}
    >
      <span className="keepsake__art" style={{ width: pieceWidth, height: pieceHeight }}>
        <KeepsakeShape piece={piece} />
      </span>
    </Motion.button>
  )
}
