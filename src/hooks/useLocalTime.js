import { useEffect, useState } from 'react'

/**
 * Live local clock formatted for New Delhi (IST).
 */
export function useLocalTime(timezone = 'Asia/Kolkata') {
  const [time, setTime] = useState('')

  useEffect(() => {
    const format = () => {
      try {
        const now = new Date()
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: timezone,
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }).format(now)
        setTime(`${formatted.toUpperCase()} IST`)
      } catch {
        setTime('IST')
      }
    }
    format()
    const id = setInterval(format, 30000)
    return () => clearInterval(id)
  }, [timezone])

  return time
}
