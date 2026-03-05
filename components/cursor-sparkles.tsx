"use client"

import { useEffect, useState, useRef } from "react"

interface Sparkle {
  id: number
  x: number
  y: number
  size: number
  color: string
}

const colors = ["var(--primary)", "var(--accent)", "var(--wax)", "#f5a0b0", "#ffd700"]

export function CursorSparkles() {
  const [sparkles, setSparkles] = useState<Sparkle[]>([])
  const throttleRef = useRef(0)

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      const now = Date.now()
      if (now - throttleRef.current < 50) return
      throttleRef.current = now

      const sparkle: Sparkle = {
        id: now,
        x: e.clientX,
        y: e.clientY,
        size: Math.random() * 8 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
      }

      setSparkles((prev) => [...prev.slice(-20), sparkle])
      setTimeout(() => {
        setSparkles((prev) => prev.filter((s) => s.id !== sparkle.id))
      }, 800)
    }

    window.addEventListener("mousemove", handleMove)
    return () => window.removeEventListener("mousemove", handleMove)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-50" aria-hidden="true">
      {sparkles.map((sparkle) => (
        <svg
          key={sparkle.id}
          className="absolute"
          style={{
            left: sparkle.x - sparkle.size / 2,
            top: sparkle.y - sparkle.size / 2,
            width: sparkle.size,
            height: sparkle.size,
            animation: "sparkle-fade 0.8s ease-out forwards",
          }}
          viewBox="0 0 24 24"
          fill={sparkle.color}
        >
          <path d="M12 2l2.4 7.2H22l-6 4.8 2.4 7.2L12 16.4 5.6 21.2 8 14 2 9.2h7.6z" />
        </svg>
      ))}
    </div>
  )
}
