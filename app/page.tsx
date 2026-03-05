"use client"

import { useState } from "react"
import { IntroScreen } from "@/components/intro-screen"
import { Envelope } from "@/components/envelope"
import { FloatingHearts } from "@/components/floating-hearts"
import { CursorSparkles } from "@/components/cursor-sparkles"
import { MusicToggle } from "@/components/music-toggle"
import { EncouragementGrid } from "@/components/encouragement-grid"

type AppScreen = "intro" | "letter"

export default function Home() {
  const [screen, setScreen] = useState<AppScreen>("intro")
  const [transitioning, setTransitioning] = useState(false)

  const handleAccept = () => {
    setTransitioning(true)
    setTimeout(() => {
      setScreen("letter")
      setTransitioning(false)
    }, 800)
  }

  return (
    <main className="relative min-h-screen bg-background overflow-hidden">
      <FloatingHearts />
      <CursorSparkles />
      <MusicToggle />

      {/* Intro Screen */}
      {screen === "intro" && (
        <div
          className={`transition-all duration-800 ${
            transitioning
              ? "opacity-0 scale-95 blur-sm"
              : "opacity-100 scale-100 blur-0"
          }`}
        >
          <IntroScreen onAccept={handleAccept} />
        </div>
      )}

      {/* Letter Screen */}
      {screen === "letter" && (
        <div className="flex flex-col items-center justify-center min-h-screen px-4 py-12 animate-in fade-in zoom-in-95 duration-1000">
          {/* Title */}
          <div className="relative z-10 text-center mb-10 md:mb-14">
            <p className="font-sans text-sm md:text-base text-muted-foreground tracking-[0.3em] uppercase mb-3 font-light">
              February 14th
            </p>
            <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl text-primary text-balance leading-tight">
              A Letter For You, My Love
            </h1>
            <div className="flex items-center justify-center gap-4 mt-4">
              <span className="h-px w-12 bg-accent" />
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="var(--primary)"
                aria-hidden="true"
              >
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
              <span className="h-px w-12 bg-accent" />
            </div>
            <p className="font-serif text-xl md:text-2xl text-primary/80 mt-5">
              To: Aivan Sanchez
            </p>
            <p className="font-sans text-sm text-muted-foreground tracking-widest uppercase mt-1 font-light">
              From: Kriscel
            </p>
          </div>

          {/* Envelope */}
          <div className="relative z-10">
            <Envelope />
          </div>

          {/* Footer */}
          <footer className="relative z-10 mt-12 text-center">
            <p className="font-sans text-xs text-muted-foreground/60 tracking-widest uppercase">
              Click anywhere for hearts
            </p>
          </footer>

          {/* Encouragement Grid */}
          <EncouragementGrid />
        </div>
      )}
    </main>
  )
}
