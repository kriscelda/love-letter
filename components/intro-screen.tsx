"use client"

import { useState, useEffect } from "react"
import { CuteCat } from "./cute-cat"

type IntroStep = "greeting" | "question" | "rejected"

interface IntroScreenProps {
  onAccept: () => void
}

export function IntroScreen({ onAccept }: IntroScreenProps) {
  const [step, setStep] = useState<IntroStep>("greeting")
  const [fadeIn, setFadeIn] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setFadeIn(true), 100)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (step === "greeting") {
      const timer = setTimeout(() => setStep("question"), 2500)
      return () => clearTimeout(timer)
    }
  }, [step])

  return (
    <div
      className={`flex flex-col items-center justify-center min-h-screen px-6 transition-opacity duration-1000 ${
        fadeIn ? "opacity-100" : "opacity-0"
      }`}
    >
      {step === "greeting" && (
        <div className="flex flex-col items-center gap-6 animate-in fade-in zoom-in duration-700">
          <div className="animate-gentle-bounce">
            <CuteCat />
          </div>
          <div className="text-center">
            <h1 className="font-serif text-4xl md:text-6xl text-primary leading-tight">
              Hey Baby!
            </h1>
            <div className="flex items-center justify-center gap-3 mt-3">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="var(--primary)"
                aria-hidden="true"
              >
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="var(--accent)"
                aria-hidden="true"
              >
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="var(--primary)"
                aria-hidden="true"
              >
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </div>
          </div>
        </div>
      )}

      {step === "question" && (
        <div className="flex flex-col items-center gap-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="animate-gentle-bounce">
            <CuteCat />
          </div>
          <div className="text-center">
            <h2 className="font-serif text-3xl md:text-5xl text-primary text-balance leading-tight mb-2">
              Would you like to
            </h2>
            <h2 className="font-serif text-3xl md:text-5xl text-primary text-balance leading-tight">
              see your gift?
            </h2>
          </div>

          <div className="flex items-center gap-6 mt-4">
            {/* X button */}
            <button
              onClick={() => setStep("rejected")}
              className="group relative w-16 h-16 md:w-20 md:h-20 rounded-full border-2 border-muted-foreground/30 bg-secondary hover:bg-destructive/10 hover:border-destructive transition-all duration-300 flex items-center justify-center"
              aria-label="No thanks"
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                className="text-muted-foreground group-hover:text-destructive transition-colors"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            {/* Check button */}
            <button
              onClick={onAccept}
              className="group relative w-16 h-16 md:w-20 md:h-20 rounded-full border-2 border-primary/50 bg-primary/10 hover:bg-primary hover:border-primary transition-all duration-300 flex items-center justify-center shadow-lg hover:shadow-xl hover:shadow-primary/20 hover:scale-105"
              aria-label="Yes, show me!"
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-primary group-hover:text-primary-foreground transition-colors"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </button>
          </div>
        </div>
      )}

      {step === "rejected" && (
        <div className="flex flex-col items-center gap-6 animate-in fade-in zoom-in duration-500">
          <CuteCat sad />

          <div className="text-center">
            <p className="text-6xl md:text-7xl mb-4" role="img" aria-label="sad face">
              {':('}
            </p>
            <h2 className="font-serif text-3xl md:text-5xl text-primary mb-2">
              Aw Please
            </h2>
            <p className="font-sans text-muted-foreground text-base md:text-lg font-light">
              Just take a little peek...
            </p>
          </div>

          <button
            onClick={() => setStep("question")}
            className="mt-4 flex items-center gap-3 px-8 py-3 rounded-full border-2 border-primary bg-primary/10 hover:bg-primary text-primary hover:text-primary-foreground transition-all duration-300 shadow-md hover:shadow-lg hover:shadow-primary/20 hover:scale-105"
            aria-label="Go back to question"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            <span className="font-serif text-xl md:text-2xl">
              Okay, ask me again
            </span>
          </button>
        </div>
      )}
    </div>
  )
}
