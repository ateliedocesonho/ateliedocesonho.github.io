import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import ReactSnowfall from 'react-snowfall'

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handleChange = () => setReduced(query.matches)
    query.addEventListener('change', handleChange)
    return () => query.removeEventListener('change', handleChange)
  }, [])

  return reduced
}

export function Snowfall() {
  const reducedMotion = usePrefersReducedMotion()

  if (reducedMotion || typeof document === 'undefined') return null

  return createPortal(
    <div aria-hidden="true">
      <ReactSnowfall
        color="#ffffff"
        snowflakeCount={100}
        radius={[0.5, 2.5]}
        speed={[1, 2]}
        wind={[-0.25, 1]}
        opacity={[0.2, 0.7]}
        rotationSpeed={[-1.2, 1.2]}
        style={{
          position: 'fixed',
          width: '100vw',
          height: '100vh',
          zIndex: 0,
          pointerEvents: 'none',
          willChange: 'transform',
          transform: 'translateZ(0)',
        }}
      />
    </div>,
    document.body,
  )
}
