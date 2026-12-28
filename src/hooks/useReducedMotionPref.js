import { useEffect, useState } from 'react'

/**
 * Tracks user preference for reduced motion (system preference + manual toggle).
 */
export function useReducedMotionPref() {
  const [manualReduce, setManualReduce] = useState(false)
  const [systemReduce, setSystemReduce] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setSystemReduce(mq.matches)
    const onChange = (e) => setSystemReduce(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const reduced = manualReduce || systemReduce

  useEffect(() => {
    document.documentElement.classList.toggle('reduced-motion', manualReduce)
  }, [manualReduce])

  return { reduced, manualReduce, toggleReduced: () => setManualReduce((v) => !v) }
}
