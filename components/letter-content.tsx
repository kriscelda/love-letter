"use client"

import { useEffect, useState } from "react"

const defaultLines = [
  "My Dearest Aivan Sanchez,",
  "",
  "Every moment with you feels like a page",
  "from the most beautiful love story",
  "ever written. Your smile is the sunrise",
  "that warms my soul, and your laughter",
  "is the melody my heart dances to.",
  "",
  "In a world of billions, my heart chose",
  "you \u2014 not by chance, but by a love so",
  "deep it feels written in the stars.",
  "",
  "You are my today and all of my",
  "tomorrows. Every love story is beautiful,",
  "but ours is my favorite.",
  "",
  "Happy Valentine\u2019s Day, my love.",
  "",
  "Forever & Always,",
  "Love, Kriscel",
]

export function LetterContent({
  visible,
  customMessage,
}: {
  visible: boolean
  customMessage?: string | null
}) {
  const [visibleLines, setVisibleLines] = useState(0)

  const letterLines = customMessage
    ? customMessage.split("\n")
    : defaultLines

  useEffect(() => {
    if (!visible) {
      setVisibleLines(0)
      return
    }

    const timer = setInterval(() => {
      setVisibleLines((prev) => {
        if (prev >= letterLines.length) {
          clearInterval(timer)
          return prev
        }
        return prev + 1
      })
    }, 120)

    return () => clearInterval(timer)
  }, [visible, letterLines.length])

  return (
    <div className="relative px-8 py-10 md:px-14 md:py-14">
      {/* Paper lines */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {Array.from({ length: Math.max(24, letterLines.length + 4) }).map((_, i) => (
          <div
            key={i}
            className="border-b border-[var(--accent)]/10"
            style={{ height: "32px" }}
          />
        ))}
      </div>

      {/* Red margin line */}
      <div
        className="absolute top-0 bottom-0 left-16 md:left-20 w-px bg-primary/20"
        aria-hidden="true"
      />

      {/* Letter text */}
      <div className="relative z-10 ml-4 md:ml-8 space-y-0">
        {letterLines.map((line, index) => {
          const isSignature = index >= letterLines.length - 3 && line.trim() !== ""
          const isGreeting = index === 0

          return (
            <div
              key={index}
              className={`transition-all duration-700 ${
                index < visibleLines
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-2"
              }`}
              style={{
                transitionDelay: `${index * 60}ms`,
                minHeight: line === "" ? "24px" : "32px",
                lineHeight: "32px",
              }}
            >
              {line && (
                <span
                  className={`${
                    isGreeting || isSignature
                      ? "font-serif text-xl md:text-2xl text-primary"
                      : "font-sans text-base md:text-lg text-foreground font-light tracking-wide"
                  }`}
                >
                  {line}
                </span>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
