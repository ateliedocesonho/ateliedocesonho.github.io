import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import SnowfallCanvas from 'react-snowfall'

const FLAKE_PATHS = `
  <path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1" />
  <path d="M12 5.5 9.5 8M12 5.5 14.5 8M12 18.5 9.5 16M12 18.5 14.5 16" />
  <path d="M5.6 8.5 8.8 9.2M5.6 8.5 6.3 11.7M18.4 15.5 15.2 14.8M18.4 15.5 17.7 12.3" />
  <path d="M18.4 8.5 15.2 9.2M18.4 8.5 17.7 11.7M5.6 15.5 8.8 14.8M5.6 15.5 6.3 12.3" />`

// Contorno vinho suave para o floco aparecer no fundo da home.
const SNOWFLAKE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <g stroke="#7d5a60" stroke-width="4.5" opacity="0.3">${FLAKE_PATHS}</g>
  <g stroke="#ffffff" stroke-width="2.6">${FLAKE_PATHS}</g>
</svg>`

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
  // undefined = carregando; [] = SVG falhou e a lib desenha círculos brancos.
  const [images, setImages] = useState<CanvasImageSource[] | undefined>()

  useEffect(() => {
    const flake = new Image()
    flake.onload = () => setImages([flake])
    flake.onerror = () => setImages([])
    flake.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(SNOWFLAKE_SVG)}`
    return () => {
      flake.onload = null
      flake.onerror = null
    }
  }, [])

  if (reducedMotion || !images || typeof document === 'undefined') return null

  return createPortal(
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <SnowfallCanvas
        color="#ffffff"
        images={images}
        snowflakeCount={70}
        radius={[9, 15]}
        speed={[0.4, 1.2]}
        wind={[-0.25, 0.6]}
        opacity={[0.55, 0.9]}
        rotationSpeed={[-1.2, 1.2]}
        style={{ position: 'absolute', width: '100%', height: '100%' }}
      />
    </div>,
    document.body,
  )
}
