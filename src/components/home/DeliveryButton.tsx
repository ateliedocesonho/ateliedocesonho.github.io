import { useEffect, useState } from 'react'
import { LoaderCircle, ShoppingBag } from 'lucide-react'
import { HomeActionButton } from './HomeActionButton'

const STORE_STATUS_URL = 'https://allow-cors.maycowmoura.workers.dev/?url=https://app.instadelivery.com.br/api/stores/by-slug/ateliedocesonho'

type StoreStatus = 'open' | 'closed'
type DeliveryStatus = StoreStatus | React.ReactNode | 'loading' | 'unknown'

interface StoreTime {
  day: number | string
  time_open: string
  time_close: string
}

interface StoreStatusData {
  is_open?: number | boolean
  times?: Record<string, StoreTime[]>
}

async function fetchStoreStatus(): Promise<StoreStatus | null> {
  try {
    const response = await fetch(`${STORE_STATUS_URL}?t=${Date.now()}`, {
      cache: 'no-store',
    })
    if (!response.ok) return null

    const data = (await response.json()) as StoreStatusData
    return isStoreOpen(data) ? 'open' : 'closed'
  } catch {
    return null
  }
}

function dentroDoHorario(data: StoreStatusData): boolean {
  const now = new Date();
  const weekday = now.getDay();
  const hour = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes(),).padStart(2, '0')}`

  const horarios = data.times?.['1'] ?? []
  for (const horario of horarios) {
    if (Number(horario.day) === weekday) {
      return hour >= horario.time_open && hour <= horario.time_close
    }
  }

  return false
}

function isStoreOpen(data: StoreStatusData): boolean {
  const noHorario = dentroDoHorario(data)
  const fechadoTemporariamente = !data.is_open
  return noHorario && !fechadoTemporariamente
}

export function DeliveryButton() {
  const [status, setStatus] = useState<DeliveryStatus>('loading')

  useEffect(() => {
    fetchStoreStatus().then((result) => setStatus(result ?? 'unknown'))
  }, [])

  let label: React.ReactNode = (
    <span className="inline-flex items-center gap-1.5">
      Pedir delivery
      {status === 'loading' && (
        <LoaderCircle
          size={14}
          className="animate-spin opacity-80"
          aria-hidden="true"
        />
      )}
    </span>
  );

  if (status === 'open') {
    label = 'Pedir delivery [aberto agora]'
  } else if (status === 'closed') {
    label = 'Pedir delivery [fechado]'
  }

  const description = status == 'closed'
    ? 'Você pode agendar seu pedido para depois.'
    : 'Pedidos imediatos pela plataforma.';

  return (
    <HomeActionButton
      id="delivery"
      label={label}
      description={description}
      href="https://instadelivery.com.br/ateliedocesonho"
      icon={ShoppingBag}
      style="primary"
    />
  )
}
