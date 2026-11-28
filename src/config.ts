import type { HomeLink, StoreSettings } from './types/catalog'

// Tema de Natal da home. `false` desliga neve, gorro, fundo escuro e esconde o
// botão do cardápio. `backgroundDelayMs` define quando o fundo vira vinho.
export const christmasTheme = {
  enabled: true,
  backgroundDelayMs: 2000,
} as const

export const store: StoreSettings = {
  name: 'Ateliê Doce Sonho',
  whatsappNumber: '5521967429120',
  instagramUrl: 'https://instagram.com/ateliedocesonhorv',
  instagramHandle: '@ateliedocesonhorv',
  advanceNoticeDays: 3,
  depositPercent: 50,
  acceptsCard: true,
  pickupPolicy: 'Retirada no ateliê.',
  deliveryPolicy: 'Não fazemos entrega própria.',
  cancellationNoticeDays: 7,
  transportPolicy:
    'O cliente deve solicitar o Uber Flash; o ateliê não se responsabiliza por problemas ou acidentes durante o transporte.',
}

export const homeLinks: HomeLink[] = [
  {
    id: 'delivery',
    label: 'Pedir delivery agora',
    description: 'Pedidos imediatos pela plataforma.',
    href: 'https://instadelivery.com.br/ateliedocesonho',
    icon: 'shopping-bag',
    style: 'primary',
  },
  {
    id: 'natal',
    label: 'Cardápio Especial de Natal',
    description: 'Delícias especiais para deixar seu Natal mais doce',
    href: '#/cardapio-natal',
    icon: 'sparkles',
    style: 'secondary',
  },
]
