import { useEffect, useState } from 'react'
import { DIGITS } from '../data/keepsakes'

export function usePuzzleEngine({ playSnap, playLock, playError, playReveal }) {
  const [index, setIndex] = useState(0)
  const [placed, setPlaced] = useState([])
  const [feedback, setFeedback] = useState('')
  const [solved, setSolved] = useState(false)
  const digit = DIGITS[index]
  const locked = digit && placed.length === digit.parts.length
  const next = digit?.parts.find(part => !placed.includes(part.id))

  useEffect(() => {
    if (!locked) return
    playLock()
    const timer = window.setTimeout(() => {
      setIndex(index + 1)
      setPlaced([])
      setFeedback('')
      if (index + 1 === DIGITS.length) playReveal()
    }, 1350)
    return () => window.clearTimeout(timer)
  }, [index, locked, playLock, playReveal])

  useEffect(() => {
    if (!next) return
    const timer = window.setTimeout(() => setFeedback('hint'), 22000)
    return () => window.clearTimeout(timer)
  }, [next])

  const tryPiece = id => {
    if (!digit || locked || placed.includes(id)) return false
    if (!digit.parts.some(part => part.id === id)) {
      playError()
      setFeedback('miss')
      return false
    }
    playSnap()
    setPlaced(previous => previous.includes(id) ? previous : [...previous, id])
    setFeedback('')
    return true
  }

  return {
    index, placed, digit, locked, tryPiece, solved, feedback,
    hint: feedback === 'hint' ? next : null,
    showHint: () => setFeedback('hint'),
    solve: () => {
      playReveal()
      setSolved(true)
    },
  }
}
