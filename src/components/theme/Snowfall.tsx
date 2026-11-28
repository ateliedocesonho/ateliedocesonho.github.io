import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
// https://github.com/cahilfoley/react-snowfall
import ReactSnowfall from 'react-snowfall'

const SNOWFLAKE_URL = `${import.meta.env.BASE_URL}christimas/floco-de-neve.svg`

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
  // undefined = carregando; [] = imagem falhou e a lib desenha círculos brancos.
  const [images, setImages] = useState<HTMLImageElement[] | undefined>()

  useEffect(() => {
    const flake = document.createElement('img')
    flake.onload = () => setImages([flake])
    flake.onerror = () => setImages([])
    flake.src = SNOWFLAKE_URL
    return () => {
      flake.onload = null
      flake.onerror = null
    }
  }, [])

  if (reducedMotion || !images || typeof document === 'undefined') return null

  return createPortal(
    <div aria-hidden="true">
      <ReactSnowfall
        color="#ffffff"
        snowflakeCount={120}
        radius={[9, 25]}
        speed={[1, 2]}
        wind={[-0.25, 0.6]}
        opacity={[0.55, 0.85]}
        rotationSpeed={[-1.2, 1.2]}
        images={images}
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
