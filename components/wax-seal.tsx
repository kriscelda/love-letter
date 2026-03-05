"use client"

export function WaxSeal({ className }: { className?: string }) {
  return (
    <div className={`relative ${className ?? ""}`}>
      <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="32" cy="32" r="28" fill="var(--wax)" />
        <circle cx="32" cy="32" r="24" fill="var(--wax)" stroke="var(--primary)" strokeWidth="0.5" opacity="0.8" />
        <circle cx="32" cy="32" r="20" fill="none" stroke="var(--primary-foreground)" strokeWidth="0.5" opacity="0.3" />
        {/* Heart in the center */}
        <path
          d="M32 44l-1.5-1.36C24.4 37.36 21 34.28 21 30.5 21 27.42 23.42 25 26.5 25c1.74 0 3.41.81 4.5 2.09C32.09 25.81 33.76 25 35.5 25 38.58 25 41 27.42 41 30.5c0 3.78-3.4 6.86-8.55 11.54L32 44z"
          fill="var(--primary-foreground)"
          opacity="0.9"
        />
        {/* Decorative drips */}
        <ellipse cx="18" cy="38" rx="4" ry="5" fill="var(--wax)" />
        <ellipse cx="46" cy="36" rx="3.5" ry="4.5" fill="var(--wax)" />
        <ellipse cx="28" cy="56" rx="3" ry="4" fill="var(--wax)" />
        <ellipse cx="38" cy="58" rx="2.5" ry="3" fill="var(--wax)" />
        <ellipse cx="14" cy="28" rx="3" ry="3.5" fill="var(--wax)" />
        <ellipse cx="50" cy="30" rx="2.5" ry="3" fill="var(--wax)" />
      </svg>
    </div>
  )
}
