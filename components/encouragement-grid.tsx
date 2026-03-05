"use client"

import { useState, useCallback } from "react"

const encouragements = [
  {
    number: 1,
    title: "You Are Enough",
    message:
      "You don't have to be perfect. You are more than enough exactly as you are, Aivan. Never forget that.",
  },
  {
    number: 2,
    title: "You Are Strong",
    message:
      "Even on the days that feel impossible, you keep going. That strength is something I admire so much about you.",
  },
  {
    number: 3,
    title: "You Are Loved",
    message:
      "No matter what happens, you are deeply, completely, and endlessly loved. By me, always.",
  },
  {
    number: 4,
    title: "You Make Me Proud",
    message:
      "Everything you work hard for, every little win and big dream — I see it all, and I am so proud of you.",
  },
  {
    number: 5,
    title: "You Deserve Happiness",
    message:
      "You deserve all the good things life has to offer. Every smile, every laugh, every beautiful moment.",
  },
  {
    number: 6,
    title: "You Are Beautiful",
    message:
      "Inside and out, you are the most beautiful person I know. Your heart shines brighter than any star.",
  },
  {
    number: 7,
    title: "Keep Going",
    message:
      "On tough days, remember: you have survived every single bad day so far. You will get through this too.",
  },
  {
    number: 8,
    title: "You Inspire Me",
    message:
      "The way you care, the way you love, the way you try — you inspire me to be a better person every day.",
  },
  {
    number: 9,
    title: "I Believe in You",
    message:
      "Whatever dream you are chasing, whatever goal feels far away — I believe in you with all my heart. You can do this.",
  },
]

export function EncouragementGrid() {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedCard, setSelectedCard] = useState<number | null>(null)
  const [revealedCards, setRevealedCards] = useState<Set<number>>(new Set())

  const handleToggle = useCallback(() => {
    if (isOpen) {
      setSelectedCard(null)
    }
    setIsOpen((prev) => !prev)
  }, [isOpen])

  const handleCardClick = useCallback((index: number) => {
    setRevealedCards((prev) => {
      const next = new Set(prev)
      next.add(index)
      return next
    })
    setSelectedCard(index)
  }, [])

  const handleBack = useCallback(() => {
    setSelectedCard(null)
  }, [])

  return (
    <>
      {/* Floating Heart Trigger Button */}
      <button
        onClick={handleToggle}
        className={`fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110 active:scale-95 ${
          isOpen
            ? "bg-primary/20 ring-2 ring-primary"
            : "bg-primary"
        }`}
        aria-label="Open words of encouragement"
      >
        <svg
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill={isOpen ? "var(--primary)" : "var(--primary-foreground)"}
        >
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      </button>

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-foreground/40 backdrop-blur-sm animate-in fade-in duration-300"
          onClick={handleToggle}
        />
      )}

      {/* Panel */}
      <div
        className={`fixed bottom-24 right-6 z-50 transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
          isOpen
            ? "opacity-100 translate-y-0 scale-100"
            : "opacity-0 translate-y-8 scale-90 pointer-events-none"
        }`}
      >
        <div className="w-[320px] md:w-[360px] bg-card rounded-2xl shadow-2xl border border-border overflow-hidden">
          {/* Header */}
          <div className="px-5 pt-5 pb-3 text-center border-b border-border">
            <h3 className="font-serif text-2xl text-primary">
              Words For You
            </h3>
            <p className="font-sans text-xs text-muted-foreground mt-1 tracking-wide">
              Tap a number to reveal a message
            </p>
          </div>

          {/* Content */}
          <div className="p-4">
            {selectedCard === null ? (
              /* 3x3 Grid */
              <div className="grid grid-cols-3 gap-3">
                {encouragements.map((item, index) => {
                  const isRevealed = revealedCards.has(index)
                  return (
                    <button
                      key={index}
                      onClick={() => handleCardClick(index)}
                      className={`relative aspect-square rounded-xl flex flex-col items-center justify-center gap-1 transition-all duration-300 hover:scale-105 active:scale-95 ${
                        isRevealed
                          ? "bg-primary/10 border-2 border-primary/30"
                          : "bg-secondary border-2 border-border hover:border-primary/40 hover:bg-primary/5"
                      }`}
                    >
                      <span
                        className={`font-serif text-3xl leading-none ${
                          isRevealed
                            ? "text-primary"
                            : "text-foreground"
                        }`}
                      >
                        {item.number}
                      </span>
                      {isRevealed && (
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="var(--primary)"
                          className="absolute top-2 right-2"
                        >
                          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                        </svg>
                      )}
                    </button>
                  )
                })}
              </div>
            ) : (
              /* Selected Message */
              <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
                <div className="text-center py-4 px-2">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <span className="font-serif text-3xl text-primary">
                      {encouragements[selectedCard].number}
                    </span>
                  </div>
                  <h4 className="font-serif text-2xl text-primary mb-3">
                    {encouragements[selectedCard].title}
                  </h4>
                  <p className="font-sans text-base text-foreground leading-relaxed">
                    {encouragements[selectedCard].message}
                  </p>
                </div>
                <button
                  onClick={handleBack}
                  className="w-full mt-4 py-3 rounded-xl bg-secondary text-foreground font-sans text-sm tracking-wide hover:bg-primary/10 transition-colors duration-200 flex items-center justify-center gap-2"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M19 12H5" />
                    <path d="m12 19-7-7 7-7" />
                  </svg>
                  Back to all messages
                </button>
              </div>
            )}
          </div>

          {/* Footer with progress */}
          <div className="px-5 pb-4 pt-1">
            <div className="flex items-center justify-between text-xs text-muted-foreground font-sans">
              <span>
                {revealedCards.size} of {encouragements.length} revealed
              </span>
              <span className="flex gap-1">
                {encouragements.map((_, i) => (
                  <span
                    key={i}
                    className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                      revealedCards.has(i) ? "bg-primary" : "bg-border"
                    }`}
                  />
                ))}
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
