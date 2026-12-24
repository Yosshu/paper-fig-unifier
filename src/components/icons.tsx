import type { ReactNode } from 'react'

function Icon({ size = 16, children }: { size?: number; children: ReactNode }) {
  return (
    <svg
      className="icon"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  )
}

/** App icon, simplified for small sizes. Source: design/icon.svg */
export function Logo() {
  return (
    <svg className="logo" width={34} height={34} viewBox="0 0 512 512" aria-hidden="true">
      <rect width="512" height="512" rx="112.64" fill="#1850b5" />
      <path d="M144 304C208 304 208 208 256 208S304 304 368 304V368H144z" fill="#ffb23e" />
      <path
        d="M144 48V368H464M48 144H368V464"
        fill="none"
        stroke="#f4f8ff"
        strokeWidth={40}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export const IconLock = () => (
  <Icon size={14}>
    <rect x="5" y="11" width="14" height="10" rx="2" />
    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
  </Icon>
)

export const IconUpload = () => (
  <Icon size={20}>
    <path d="M12 16V4M7 9l5-5 5 5M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" />
  </Icon>
)

export const IconCheck = () => (
  <Icon>
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </Icon>
)

export const IconAlert = () => (
  <Icon>
    <path d="M12 3.5L21.5 20H2.5ZM12 10v4.5M12 17.2v.3" />
  </Icon>
)

export const IconClose = () => (
  <Icon>
    <path d="M6 6l12 12M18 6L6 18" />
  </Icon>
)

export const IconReset = () => (
  <Icon size={14}>
    <path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v5h5" />
  </Icon>
)

export const IconDownload = () => (
  <Icon size={18}>
    <path d="M12 4v12M7 11l5 5 5-5M4 20h16" />
  </Icon>
)
