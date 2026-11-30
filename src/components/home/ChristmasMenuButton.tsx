import { Sparkles } from 'lucide-react'
import { christmasTheme } from '../../config'
import { SantaHat } from '../theme/SantaHat'
import { HomeActionButton } from './HomeActionButton'

export function ChristmasMenuButton() {
  if (!christmasTheme.enabled) return null

  return (
    <HomeActionButton
      id="natal"
      label="Cardápio Especial de Natal"
      description="Delícias especiais para deixar seu Natal mais doce"
      href="#/cardapio-natal"
      icon={Sparkles}
      style="secondary"
      decoration={<SantaHat />}
    />
  )
}
