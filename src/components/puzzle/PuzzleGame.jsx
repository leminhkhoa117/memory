import { motion as Motion } from 'framer-motion'
import { PhoneCall } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import puzzleContent from '../../data/puzzleContent'
import { ANSWER, DIGITS } from '../../data/keepsakes'
import { usePuzzleEngine } from '../../hooks/usePuzzleEngine'
import { usePuzzleSound } from '../../hooks/usePuzzleSound'
import ParticleField from '../ParticleField'
import KeepsakeItem from './KeepsakeItem'
import KeepsakeShape from './KeepsakeShape'
import DigitTray from './DigitTray'
import HintButton from './HintButton'
import RotaryDial from './RotaryDial'
import SuccessOverlay from './SuccessOverlay'
import '../../styles/puzzle.css'

const ordinals = ['nhất', 'hai', 'ba', 'tư']

function PuzzleGame({ onComplete }) {
  const boardRef = useRef(null)
  const [metrics, setMetrics] = useState(null)
  const [isLeaving, setIsLeaving] = useState(false)
  const [isDialOpen, setIsDialOpen] = useState(true)
  const sound = usePuzzleSound()
  const game = usePuzzleEngine(sound)
  const { index, digit, placed, hint, locked } = game

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect
      const portrait = width < height * 1.1
      const unit = portrait
        ? Math.min(width / 540, height / 690, 1)
        : Math.min(width / 1020, height / 470, 1)
      setMetrics({ width, height, unit, portrait })
    })
    observer.observe(boardRef.current)
    return () => observer.disconnect()
  }, [])

  let message = puzzleContent.hint
  if (!digit) message = puzzleContent.trayLabel
  else if (locked) message = `Đúng rồi! Ghép được số ${digit.value}.`
  else if (hint) message = `Thử đặt ${hint.label.toLowerCase()} lên giấy nhé.`
  else if (game.feedback === 'miss') message = 'Chưa khớp rồi. Thử món khác xem sao!'
  else if (placed.length) message = 'Khớp rồi! Còn thiếu một món nữa.'

  return (
    <Motion.section
      className="puzzle"
      initial={{ opacity: 0 }}
      animate={{ opacity: isLeaving ? 0 : 1 }}
      transition={{ duration: 0.7 }}
      style={{ pointerEvents: isLeaving ? 'none' : 'auto' }}
      aria-label={puzzleContent.title}
    >
      <ParticleField id="puzzle-particles" variant="archive" />
      <div className="puzzle__inner">
        <header className="puzzle__header">
          <h1 className="puzzle__title">{digit ? `Manh mối thứ ${ordinals[index]}` : 'Đã đủ bốn số'}</h1>
          <p className="puzzle__hint-line" aria-live="polite">
            {digit?.clue ?? 'Quay dãy số vừa tìm được để mở cuốn sổ.'}
          </p>
        </header>
        <div className="puzzle__board" ref={boardRef}>
          {digit && metrics && (
            <>
              <div
                className={`puzzle__sheet${locked ? ' puzzle__sheet--complete' : ''}`}
                style={{ width: 224 * metrics.unit, height: 264 * metrics.unit }}
                aria-hidden="true"
              >
                {!placed.length && !hint && <span className="puzzle__unknown">?</span>}
                {hint && (
                  <span
                    className="keepsake-ghost"
                    style={{
                      left: (hint.x + 32) * metrics.unit, top: (hint.y + 32) * metrics.unit,
                      width: hint.width * metrics.unit, height: hint.height * metrics.unit,
                    }}
                  >
                    <KeepsakeShape piece={hint} />
                  </span>
                )}
              </div>
              {DIGITS.slice(index).flatMap(number => number.parts.map(piece => (
                <KeepsakeItem
                  key={piece.id}
                  piece={piece}
                  metrics={metrics}
                  placed={placed.includes(piece.id)}
                  hinted={piece.id === hint?.id}
                  boardRef={boardRef}
                  onTry={game.tryPiece}
                />
              )))}
            </>
          )}
          {!digit && !isDialOpen && !game.solved && (
            <button type="button" className="rotary-reopen" onClick={() => setIsDialOpen(true)}>
              <PhoneCall size={18} aria-hidden="true" /> Mở bàn quay số
            </button>
          )}
        </div>
        <div className="puzzle__footer">
          <DigitTray label={message} total={DIGITS.length} revealed={ANSWER.slice(0, index)} />
        </div>
      </div>
      {digit && (
        <HintButton
          label={puzzleContent.hintButtonLabel}
          disabled={locked}
          onClick={() => { sound.playTick(); game.showHint() }}
        />
      )}
      {!digit && !game.solved && (
        <div className="rotary-layer" hidden={!isDialOpen}>
          <RotaryDial
            label={puzzleContent.dialLabel}
            helper={puzzleContent.dialHelper}
            answer={ANSWER}
            onTick={sound.playTick}
            onError={sound.playError}
            onClose={() => setIsDialOpen(false)}
            onSolved={game.solve}
          />
        </div>
      )}
      {game.solved && (
        <SuccessOverlay
          title={puzzleContent.successTitle}
          line={puzzleContent.successLine}
          prompt={puzzleContent.successPrompt}
          cta={puzzleContent.cta}
          onContinue={() => { setIsLeaving(true); onComplete() }}
        />
      )}
    </Motion.section>
  )
}

export default PuzzleGame
