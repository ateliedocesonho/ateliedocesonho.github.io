import type { ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Link } from 'react-router-dom'

interface HomeActionButtonProps {
  id: string
  label: ReactNode
  description: string
  href: string
  icon: LucideIcon
  style: 'primary' | 'secondary'
  decoration?: ReactNode
}

export function HomeActionButton({
  id,
  label,
  description,
  href,
  icon: Icon,
  style,
  decoration,
}: HomeActionButtonProps) {
  const isChristmas = id === 'natal'

  const content = (
    <>
      {decoration}
      <span
        className={`flex h-10 w-10 items-center justify-center rounded-full ${
          style === 'primary' ? 'bg-white/15' : 'bg-[#781f2b]/[.08]'
        }`}
      >
        <Icon size={19} strokeWidth={1.8} />
      </span>
      <span className="min-w-0 flex-1 text-left">
        <span className="block text-[15px] font-semibold">{label}</span>
        <span
          className={`home-button-description mt-0.5 block text-xs ${
            style === 'primary' ? 'text-white/75' : 'text-[#856f6a]'
          }`}
        >
          {description}
        </span>
      </span>
      <ArrowRight size={17} className="opacity-65" />
    </>
  )

  const className = `home-button home-button--${id} flex min-h-[70px] items-center gap-3 rounded-2xl px-4 text-sm shadow-sm transition duration-200 active:scale-[.98] ${
    isChristmas ? 'relative christmas-button' : ''
  } ${
    style === 'primary'
      ? 'bg-[#781f2b] text-white shadow-[#781f2b]/15 hover:bg-[#641a25]'
      : 'border border-[#eaded4] bg-white/85 text-[#541720] hover:border-[#781f2b]/40 hover:bg-white'
  }`

  return href.startsWith('#') ? (
    <Link to={href.slice(1)} className={className}>
      {content}
    </Link>
  ) : (
    <a href={href} target="_blank" rel="noreferrer" className={className}>
      {content}
    </a>
  )
}
