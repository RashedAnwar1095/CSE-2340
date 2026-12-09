import { useId } from 'react'

export default function BrandMark({ className }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}a`} x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
          <stop stopColor="#6ED5B6" />
          <stop offset="0.55" stopColor="#5AB3AC" />
          <stop offset="1" stopColor="#C4DCAC" />
        </linearGradient>
        <linearGradient id={`${id}b`} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#BF7E43" />
          <stop offset="1" stopColor="#B86238" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="30" height="30" rx="9" fill="#143D37" stroke={`url(#${id}a)`} strokeOpacity="0.55" />
      <path d="M22.5 11.2A9.3 9.3 0 1 0 22.5 20.8" stroke={`url(#${id}a)`} strokeWidth="3" strokeLinecap="round" />
      <path d="M17 7.5h6.5v12.2l-3.25-2.5-3.25 2.5z" fill={`url(#${id}b)`} />
    </svg>
  )
}
