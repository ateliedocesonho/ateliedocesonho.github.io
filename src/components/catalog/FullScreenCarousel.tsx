import { useEffect, useRef, useState } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'
import type { ProductPhoto } from '../../types/catalog'

const MIN_SCALE = 1
const MAX_SCALE = 4
const DOUBLE_TAP_SCALE = 2.5
const DOUBLE_TAP_DELAY = 320
const TAP_SLOP = 12
const SWIPE_DISTANCE = 55

interface Point {
  x: number
  y: number
}

interface FullScreenCarouselProps {
  photos: ProductPhoto[]
  title: string
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max)
}

function distance(a: Point, b: Point) {
  return Math.hypot(a.x - b.x, a.y - b.y)
}

function midpoint(a: Point, b: Point): Point {
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }
}

export function FullScreenCarousel({ photos, title }: FullScreenCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [scale, setScale] = useState(MIN_SCALE)
  const [offset, setOffset] = useState<Point>({ x: 0, y: 0 })
  const [isInteracting, setIsInteracting] = useState(false)

  const viewportRef = useRef<HTMLDivElement>(null)
  const scaleRef = useRef(MIN_SCALE)
  const offsetRef = useRef<Point>({ x: 0, y: 0 })
  const pointers = useRef(new Map<number, Point>())
  const naturalSizes = useRef(
    new Map<string, { width: number; height: number }>(),
  )
  const gesture = useRef({
    mode: 'swipe' as 'swipe' | 'pan' | 'pinch',
    start: { x: 0, y: 0 },
    startOffset: { x: 0, y: 0 },
    startScale: MIN_SCALE,
    startDistance: 1,
    startMidpoint: { x: 0, y: 0 },
  })
  const lastTap = useRef({ time: 0, x: 0, y: 0 })

  function clampOffset(value: Point, nextScale: number): Point {
    const element = viewportRef.current
    const width = element?.clientWidth ?? window.innerWidth
    const height = element?.clientHeight ?? window.innerHeight
    const size = naturalSizes.current.get(photos[activeIndex]?.src ?? '')
    let maxX = (width * (nextScale - MIN_SCALE)) / 2
    let maxY = (height * (nextScale - MIN_SCALE)) / 2

    if (size && size.width > 0 && size.height > 0) {
      const fit = Math.min(width / size.width, height / size.height)
      maxX = Math.max(0, (size.width * fit * (nextScale - MIN_SCALE)) / 2)
      maxY = Math.max(0, (size.height * fit * (nextScale - MIN_SCALE)) / 2)
    }

    return {
      x: clamp(value.x, -maxX, maxX),
      y: clamp(value.y, -maxY, maxY),
    }
  }

  function applyTransform(nextScale: number, nextOffset: Point) {
    const safeScale = clamp(nextScale, MIN_SCALE, MAX_SCALE)
    const safeOffset = clampOffset(nextOffset, safeScale)
    scaleRef.current = safeScale
    offsetRef.current = safeOffset
    setScale(safeScale)
    setOffset(safeOffset)
  }

  function goTo(index: number) {
    if (photos.length === 0) return
    setActiveIndex((index + photos.length) % photos.length)
  }

  useEffect(() => {
    scaleRef.current = MIN_SCALE
    offsetRef.current = { x: 0, y: 0 }
    setScale(MIN_SCALE)
    setOffset({ x: 0, y: 0 })
  }, [activeIndex])

  useEffect(() => {
    if (photos.length < 2) return

    function handleKeyDown(event: KeyboardEvent) {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
        return
      }

      const step =
        event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0
      if (step === 0) return

      setActiveIndex(
        (current) => (current + step + photos.length) % photos.length,
      )
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [photos.length])

  function handleTap(x: number, y: number) {
    const now = Date.now()
    const isDoubleTap =
      now - lastTap.current.time < DOUBLE_TAP_DELAY &&
      distance({ x, y }, lastTap.current) < 40

    if (!isDoubleTap) {
      lastTap.current = { time: now, x, y }
      return
    }

    lastTap.current = { time: 0, x: 0, y: 0 }
    if (scaleRef.current > MIN_SCALE) {
      applyTransform(MIN_SCALE, { x: 0, y: 0 })
      return
    }

    const rect = viewportRef.current?.getBoundingClientRect()
    if (!rect) {
      applyTransform(DOUBLE_TAP_SCALE, { x: 0, y: 0 })
      return
    }

    const localX = x - rect.left - rect.width / 2
    const localY = y - rect.top - rect.height / 2
    applyTransform(DOUBLE_TAP_SCALE, {
      x: -localX * (DOUBLE_TAP_SCALE - MIN_SCALE),
      y: -localY * (DOUBLE_TAP_SCALE - MIN_SCALE),
    })
  }

  function handlePointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.pointerType === 'mouse' && event.button !== 0) return

    event.currentTarget.setPointerCapture(event.pointerId)
    const point = { x: event.clientX, y: event.clientY }
    pointers.current.set(event.pointerId, point)
    setIsInteracting(true)

    if (pointers.current.size === 1) {
      gesture.current = {
        mode: scaleRef.current > MIN_SCALE ? 'pan' : 'swipe',
        start: point,
        startOffset: offsetRef.current,
        startScale: scaleRef.current,
        startDistance: 1,
        startMidpoint: point,
      }
      return
    }

    if (pointers.current.size === 2) {
      const [first, second] = Array.from(pointers.current.values())
      gesture.current = {
        ...gesture.current,
        mode: 'pinch',
        startMidpoint: midpoint(first, second),
        startDistance: Math.max(distance(first, second), 1),
        startScale: scaleRef.current,
        startOffset: offsetRef.current,
      }
    }
  }

  function handlePointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (!pointers.current.has(event.pointerId)) return

    const point = { x: event.clientX, y: event.clientY }
    pointers.current.set(event.pointerId, point)

    if (pointers.current.size >= 2) {
      const [first, second] = Array.from(pointers.current.values())
      const currentMidpoint = midpoint(first, second)
      const currentDistance = distance(first, second)
      const currentGesture = gesture.current

      applyTransform(
        (currentGesture.startScale * currentDistance) /
          currentGesture.startDistance,
        {
          x:
            currentGesture.startOffset.x +
            (currentMidpoint.x - currentGesture.startMidpoint.x),
          y:
            currentGesture.startOffset.y +
            (currentMidpoint.y - currentGesture.startMidpoint.y),
        },
      )
      return
    }

    const currentGesture = gesture.current
    if (currentGesture.mode === 'pan' && scaleRef.current > MIN_SCALE) {
      lastTap.current = { time: 0, x: 0, y: 0 }
      applyTransform(scaleRef.current, {
        x: currentGesture.startOffset.x + (point.x - currentGesture.start.x),
        y: currentGesture.startOffset.y + (point.y - currentGesture.start.y),
      })
    }
  }

  function releasePointer(event: ReactPointerEvent<HTMLDivElement>) {
    pointers.current.delete(event.pointerId)
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
  }

  function handlePointerUp(event: ReactPointerEvent<HTMLDivElement>) {
    if (!pointers.current.has(event.pointerId)) return

    const currentGesture = gesture.current
    releasePointer(event)

    if (pointers.current.size === 1) {
      const remaining = Array.from(pointers.current.values())[0]
      gesture.current = {
        ...gesture.current,
        mode: scaleRef.current > MIN_SCALE ? 'pan' : 'swipe',
        start: remaining,
        startOffset: offsetRef.current,
        startScale: scaleRef.current,
        startDistance: 1,
        startMidpoint: remaining,
      }
      return
    }

    if (pointers.current.size > 0) return

    setIsInteracting(false)

    if (currentGesture.mode === 'pinch') return

    const dx = event.clientX - currentGesture.start.x
    const dy = event.clientY - currentGesture.start.y

    if (
      currentGesture.mode === 'swipe' &&
      Math.abs(dx) > SWIPE_DISTANCE &&
      Math.abs(dx) > Math.abs(dy) * 1.2
    ) {
      lastTap.current = { time: 0, x: 0, y: 0 }
      goTo(activeIndex + (dx < 0 ? 1 : -1))
      return
    }

    if (Math.abs(dx) < TAP_SLOP && Math.abs(dy) < TAP_SLOP) {
      handleTap(event.clientX, event.clientY)
    }
  }

  function handlePointerCancel(event: ReactPointerEvent<HTMLDivElement>) {
    if (!pointers.current.has(event.pointerId)) return
    releasePointer(event)
    if (pointers.current.size === 0) setIsInteracting(false)
  }

  if (photos.length === 0) return null

  return (
    <div
      ref={viewportRef}
      role="region"
      aria-roledescription="carrossel"
      aria-label={title}
      className="relative h-full w-full touch-none select-none overflow-hidden bg-[#1c1111]"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
    >
      <div
        className="flex h-full w-full"
        style={{
          transform: `translate3d(-${activeIndex * 100}%, 0, 0)`,
          transition: isInteracting ? 'none' : 'transform 350ms ease-out',
        }}
      >
        {photos.map((photo, index) => (
          <div
            key={`${photo.src}-${index}`}
            role="group"
            aria-roledescription="slide"
            aria-label={`Foto ${index + 1} de ${photos.length}`}
            className="flex h-full w-full shrink-0 items-center justify-center overflow-hidden"
          >
            <div
              className="h-full w-full"
              style={{
                transform:
                  index === activeIndex
                    ? `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${scale})`
                    : undefined,
                transition: isInteracting ? 'none' : 'transform 220ms ease-out',
              }}
            >
              <img
                src={`${import.meta.env.BASE_URL}${photo.src.replace(/^\/+/, '')}`}
                alt={photo.alt}
                draggable={false}
                className="h-full w-full object-contain"
                onLoad={(event) => {
                  const { naturalWidth, naturalHeight } = event.currentTarget
                  if (naturalWidth > 0 && naturalHeight > 0) {
                    naturalSizes.current.set(photo.src, {
                      width: naturalWidth,
                      height: naturalHeight,
                    })
                  }
                }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex justify-center bg-gradient-to-t from-black/50 to-transparent px-6 pb-24 pt-12">
        <div
          role="group"
          aria-label={`Páginas de ${title}`}
          className="pointer-events-auto flex items-center gap-2"
        >
          {photos.map((photo, index) => (
            <button
              key={`dot-${photo.src}-${index}`}
              type="button"
              aria-label={`Ver foto ${index + 1}`}
              aria-current={index === activeIndex ? 'true' : undefined}
              onPointerDown={(event) => event.stopPropagation()}
              onClick={() => goTo(index)}
              className={`h-2.5 rounded-full transition-all ${
                index === activeIndex
                  ? 'w-6 bg-white'
                  : 'w-2.5 bg-white/50 hover:bg-white/80'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
