"use client"

import { useEffect, useState, useCallback } from "react"

interface Heart {
  id: number
  x: number
  y: number
  size: number
  delay: number
  duration: number
  opacity: number
}

interface BurstHeart {
  id: number
  x: number
  y: number
  size: number
  angle: number
  distance: number
}

export function FloatingHearts() {
  const [hearts, setHearts] = useState<Heart[]>([])
  const [bursts, setBursts] = useState<BurstHeart[]>([])

  useEffect(() => {
    const generated: Heart[] = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: 0,
      size: Math.random() * 16 + 8,
      delay: Math.random() * 12,
      duration: Math.random() * 8 + 10,
      opacity: Math.random() * 0.3 + 0.1,
    }))
    setHearts(generated)
  }, [])

  const handleClick = useCallback((e: React.MouseEvent) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const count = 8 + Math.floor(Math.random() * 5)
    const newBursts: BurstHeart[] = Array.from({ length: count }, (_, i) => ({
      id: Date.now() + i,
      x,
      y,
      size: Math.random() * 14 + 8,
      angle: (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5,
      distance: Math.random() * 80 + 40,
    }))
    setBursts((prev) => [...prev, ...newBursts])
    setTimeout(() => {
      setBursts((prev) => prev.filter((b) => !newBursts.find((nb) => nb.id === b.id)))
    }, 1200)
  }, [])

  return (
    <div
      className="pointer-events-auto fixed inset-0 overflow-hidden z-0 cursor-pointer"
      aria-hidden="true"
      onClick={handleClick}
    >
      {hearts.map((heart) => (
        <svg
          key={heart.id}
          className="absolute animate-float-up"
          style={{
            left: `${heart.x}%`,
            width: heart.size,
            height: heart.size,
            animationDelay: `${heart.delay}s`,
            animationDuration: `${heart.duration}s`,
            opacity: heart.opacity,
          }}
          viewBox="0 0 24 24"
          fill="var(--primary)"
        >
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      ))}

      {/* Burst hearts from clicks */}
      {bursts.map((burst) => (
        <svg
          key={burst.id}
          className="absolute pointer-events-none"
          style={{
            left: burst.x - burst.size / 2,
            top: burst.y - burst.size / 2,
            width: burst.size,
            height: burst.size,
            animation: `burst-heart 1s ease-out forwards`,
            ["--burst-x" as string]: `${Math.cos(burst.angle) * burst.distance}px`,
            ["--burst-y" as string]: `${Math.sin(burst.angle) * burst.distance}px`,
          }}
          viewBox="0 0 24 24"
          fill="var(--primary)"
        >
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      ))}
    </div>
  )
}
