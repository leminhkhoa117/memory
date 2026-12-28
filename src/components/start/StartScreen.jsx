import { motion as Motion } from 'framer-motion'
import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import ParticleField from '../ParticleField'
import '../../styles/start.css'

const EASE = [0.22, 1, 0.36, 1]

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14, delayChildren: 0.35 } },
}

const item = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.85, ease: EASE } },
}

function StartScreen({ content, onStart }) {
  const [isLeaving, setIsLeaving] = useState(false)

  const handleStart = () => {
    if (isLeaving) {
      return
    }
    setIsLeaving(true)
    onStart()
  }

  return (
    <Motion.section
      className="start"
      initial={{ opacity: 0 }}
      animate={{ opacity: isLeaving ? 0 : 1, scale: isLeaving ? 1.08 : 1 }}
      transition={{ duration: isLeaving ? 0.9 : 0.8, ease: EASE }}
      style={{ pointerEvents: isLeaving ? 'none' : 'auto' }}
      aria-label="Giới thiệu trò chơi"
    >
      <ParticleField id="start-particles" variant="archive" />
      <span className="start__lamp" aria-hidden="true" />

      <Motion.div
        className="start__inner"
        variants={container}
        initial="hidden"
        animate={isLeaving ? 'hidden' : 'visible'}
      >
        <Motion.div className="start__book" variants={item}>
          <div className="start__cover" aria-hidden="true">
            <svg viewBox="0 0 240 240" className="start__compass" fill="none" stroke="currentColor">
              <circle cx="120" cy="120" r="90" />
              <circle cx="120" cy="120" r="95" strokeDasharray="1 5.22" strokeWidth="5" />
              <circle cx="120" cy="120" r="100" />
              <circle cx="120" cy="120" r="66" strokeDasharray="3 5" />
              {Array.from({length: 8}, (_, i) => (
                <g key={i} transform={`rotate(${i * 45} 120 120)`}>
                  <path d="M120 10L107 93L120 120L133 93Z" />
                  <path d="M120 10V120L107 93Z" fill="currentColor" />
                  <path d="M85 36L83 49L95 56L82 54L75 66L77 52L65 45L79 47Z" fill="currentColor" stroke="none" />
                </g>
              ))}
            </svg>
            <div className="start__lock">
              {[0, 1, 2, 3].map(i => <span key={i}>?</span>)}
            </div>
          </div>
        </Motion.div>
        <div className="start__message">
          <Motion.h1 className="start__title" variants={item}>
            {content.title}
          </Motion.h1>
          {content.lines.map((line) => (
            <Motion.p className="start__line" key={line} variants={item}>
              {line}
            </Motion.p>
          ))}
          <Motion.div variants={item}>
            <button type="button" className="start__cta" onClick={handleStart}>
              {content.cta} <ArrowRight size={19} aria-hidden="true" />
            </button>
          </Motion.div>
        </div>
      </Motion.div>

      {/* Vệt sáng quét ngang lúc rời màn hình, như bụi bay lên khi mở hộp cũ. */}
      <Motion.span
        className="start__sweep"
        aria-hidden="true"
        initial={{ opacity: 0, scaleY: 0.2 }}
        animate={isLeaving ? { opacity: [0, 0.55, 0], scaleY: [0.2, 1, 1.6] } : {}}
        transition={{ duration: 0.95, ease: 'easeOut' }}
      />
    </Motion.section>
  )
}

export default StartScreen
