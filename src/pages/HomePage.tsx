import { Heart, Instagram, MessageCircle } from 'lucide-react'
import { ChristmasMenuButton } from '../components/home/ChristmasMenuButton'
import { DeliveryButton } from '../components/home/DeliveryButton'
import { Snowfall } from '../components/theme/Snowfall'
import { useChristmasDark } from '../components/theme/useChristmasDark'
import { christmasTheme, store } from '../config'
import { getWhatsAppUrl } from '../lib/whatsapp'

export function HomePage() {
  const dark = useChristmasDark(
    christmasTheme.enabled,
    christmasTheme.backgroundDelayMs,
  )

  return (
    <main
      className={`grain relative flex min-h-[100vh] flex-col items-center overflow-hidden bg-[#fbf8f3] px-6 pb-8 pt-12 text-center ${dark ? 'christmas-dark' : ''}`}
    >
      <div
        aria-hidden="true"
        className={`christmas-backdrop pointer-events-none absolute inset-0 ${dark ? 'is-dark' : ''}`}
      />
      {christmasTheme.enabled && <Snowfall />}
      <div className="home-glow home-glow--left pointer-events-none absolute -left-28 top-32 h-64 w-64 rounded-full bg-[#f1e4da]/70 blur-3xl" />
      <div className="home-glow home-glow--right pointer-events-none absolute -right-28 bottom-24 h-72 w-72 rounded-full bg-[#f4e6e0]/80 blur-3xl" />

      <div className="relative z-10 flex w-full max-w-sm flex-1 flex-col items-center">
        <div className="mt-4 rounded-full border border-[#eaded4] bg-white/80 p-1 shadow-sm">
          <img
            src={`${import.meta.env.BASE_URL}logo.jpg`}
            className="h-28 w-28 rounded-full object-cover"
            alt="Logo do Ateliê Doce Sonho"
          />
        </div>

        <p className="home-eyebrow mt-5 text-[10px] font-bold uppercase tracking-[.3em] text-[#8a2f38]">
          feito com carinho, para você
        </p>
        <h1 className="serif home-title mt-2 text-[36px] leading-tight text-[#541720]">
          Ateliê Doce Sonho
        </h1>
        <p className="home-description mt-3 max-w-[290px] text-sm leading-6 text-[#7d6b68]">
          Pequenos momentos ficam ainda mais doces quando são feitos à mão.
        </p>

        <div className="mt-9 flex w-full flex-col gap-3">
          <DeliveryButton />
          <ChristmasMenuButton />
        </div>

        <p className="home-location mt-7 flex items-center gap-1.5 text-xs text-[#927f7b]">
          <Heart size={13} fill="#a9595f" stroke="#a9595f" />
          Produção artesanal em São Gonçalo, RJ
        </p>
        <a
          href={store.instagramUrl}
          target="_blank"
          rel="noreferrer"
          className="home-social mt-5 flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-[#8a2f38] hover:bg-white/75"
        >
          <Instagram size={15} /> {store.instagramHandle}
        </a>
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noreferrer"
          className="mt-2 flex min-h-10 items-center gap-2 rounded-full border border-[#eaded4] bg-white/80 px-4 text-xs font-semibold text-[#781f2b] shadow-sm transition hover:border-[#cba8a0] hover:bg-white"
        >
          <MessageCircle size={15} /> Fale pelo WhatsApp
        </a>
      </div>

      <BrandingFooter />
    </main>
  )
}

function BrandingFooter() {
  return (
    <div className="home-footer relative z-10 pt-5 text-[10px] tracking-wide text-[#ac9a96]">
      © ATELIÊ DOCE SONHO
    </div>
  )
}
