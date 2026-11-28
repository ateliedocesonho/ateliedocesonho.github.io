import { useEffect } from 'react'
import { ArrowLeft, MessageCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { FullScreenCarousel } from '../components/catalog/FullScreenCarousel'
import { getWhatsAppUrl } from '../lib/whatsapp'
import type { ProductPhoto } from '../types/catalog'

// Fotos do cardápio de Natal em public/christimas.
const christmasPhotos: ProductPhoto[] = [
  { src: 'christimas/1.jpg', alt: 'Foto 1 do cardápio de Natal' },
  { src: 'christimas/2.jpg', alt: 'Foto 2 do cardápio de Natal' },
  { src: 'christimas/3.jpg', alt: 'Foto 3 do cardápio de Natal' },
  { src: 'christimas/4.jpg', alt: 'Foto 4 do cardápio de Natal' },
  { src: 'christimas/5.jpg', alt: 'Foto 5 do cardápio de Natal' },
  { src: 'christimas/6.jpg', alt: 'Foto 6 do cardápio de Natal' },
  { src: 'christimas/7.jpg', alt: 'Foto 7 do cardápio de Natal' },
]

const orderUrl = getWhatsAppUrl(
  'Olá! Vim pelo cardápio especial de Natal e gostaria de fazer um pedido.',
)

export function ChristmasMenuPage() {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [])

  return (
    <main className="relative h-[100svh] w-full overflow-hidden bg-[#1c1111] text-white">
      <FullScreenCarousel
        photos={christmasPhotos}
        title="Cardápio Especial de Natal"
      />

      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex justify-start p-4">
        <Link
          to="/"
          aria-label="Voltar para a página inicial"
          className="pointer-events-auto flex h-11 items-center gap-2 rounded-full bg-black/35 px-4 text-xs font-semibold text-white backdrop-blur-sm transition hover:bg-black/55"
        >
          <ArrowLeft size={17} /> Voltar
        </Link>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-6 z-30 flex justify-center">
        <a
          href={orderUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Pedir no WhatsApp"
          className="pointer-events-auto flex h-12 items-center gap-2 rounded-full bg-[#781f2b] px-6 text-sm font-semibold text-white shadow-lg shadow-black/30 ring-1 ring-white/20 transition hover:bg-[#641a25] active:scale-[.98]"
        >
          <MessageCircle size={18} /> Pedir no WhatsApp
        </a>
      </div>
    </main>
  )
}
