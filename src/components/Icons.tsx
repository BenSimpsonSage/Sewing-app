import type { ReactNode } from 'react'

const Svg = ({ children, size = 22 }: { children: ReactNode; size?: number }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
)

export const IconSearch = () => (
  <Svg size={18}>
    <circle cx={11} cy={11} r={7} />
    <path d="M20 20l-3.5-3.5" />
  </Svg>
)
export const IconFilter = () => (
  <Svg>
    <path d="M4 7h10M18 7h2M4 17h4M12 17h8" />
    <circle cx={16} cy={7} r={2} />
    <circle cx={10} cy={17} r={2} />
  </Svg>
)
export const IconBack = () => (
  <Svg>
    <path d="M15 18l-6-6 6-6" />
  </Svg>
)
export const IconHeart = ({ filled = false }: { filled?: boolean }) => (
  <Svg>
    <path
      d="M12 20s-7-4.4-9.2-8.7A5 5 0 0 1 12 6.4a5 5 0 0 1 9.2 4.9C19 15.6 12 20 12 20z"
      fill={filled ? 'currentColor' : 'none'}
    />
  </Svg>
)
export const IconGrid = () => (
  <Svg>
    <rect x={4} y={4} width={7} height={7} rx={2} />
    <rect x={13} y={4} width={7} height={7} rx={2} />
    <rect x={4} y={13} width={7} height={7} rx={2} />
    <rect x={13} y={13} width={7} height={7} rx={2} />
  </Svg>
)
export const IconUser = () => (
  <Svg>
    <circle cx={12} cy={8} r={4} />
    <path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
  </Svg>
)
export const IconCheck = () => (
  <Svg size={16}>
    <path d="M5 12l5 5L20 7" />
  </Svg>
)
export const IconClose = () => (
  <Svg>
    <path d="M6 6l12 12M18 6L6 18" />
  </Svg>
)
