import { useEffect, useState } from 'react'

export function useChristmasDark(enabled: boolean, delayMs: number) {
  const [dark, setDark] = useState(false)

  useEffect(() => {
    if (!enabled) {
      setDark(false)
      return
    }

    const timer = window.setTimeout(() => setDark(true), delayMs)
    return () => window.clearTimeout(timer)
  }, [enabled, delayMs])

  return dark
}
