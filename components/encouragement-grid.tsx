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
      "Everything you work hard for, every little win and big dream \u2014 I see it all, and I am so proud of you.",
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
      "The way you care, the way you love, the way you try \u2014 you inspire me to be a better person every day.",
  },
  {
    number: 9,
    title: "I Believe in You",
    message:
      "Whatever dream you are chasing, whatever goal feels far away \u2014 I believe in you with all my heart. You can do this.",
  },
  {
    number: 10,
    title: "You Light Up My World",
    message:
      "Just being near you makes everything brighter. You are the light that turns my ordinary days into something magical.",
  },
  {
    number: 11,
    title: "Your Smile Is Everything",
    message:
      "When you smile, the whole world stops for a moment. Never stop smiling, Aivan \u2014 it\u2019s the most beautiful thing I\u2019ve ever seen.",
  },
  {
    number: 12,
    title: "You Deserve Rest",
    message:
      "It\u2019s okay to slow down. You don\u2019t have to carry everything alone. Let me be your peace when the world gets heavy.",
  },
  {
    number: 13,
    title: "I\u2019m Grateful For You",
    message:
      "Every single day, I thank the universe for bringing you into my life. You are the greatest gift I\u2019ve ever received.",
  },
  {
    number: 14,
    title: "Your Heart Is Gold",
    message:
      "The kindness you show to others, the love you give so freely \u2014 your heart is pure gold, and the world is better because of you.",
  },
  {
    number: 15,
    title: "Dream Big",
    message:
      "Never shrink your dreams for anyone. You are capable of incredible things, and I\u2019ll be right beside you cheering you on.",
  },
  {
    number: 16,
    title: "You Are My Home",
    message:
      "Wherever you are, that\u2019s where I belong. You are my comfort, my safe place, my home.",
  },
  {
    number: 17,
    title: "You Are Not Alone",
    message:
      "No matter how dark or lonely things might feel, I am here. Always. You will never have to face anything alone.",
  },
  {
    number: 18,
    title: "You Make Me Better",
    message:
      "Loving you has made me a better person. You bring out the best in me and I hope I can do the same for you.",
  },
  {
    number: 19,
    title: "Today Is Yours",
    message:
      "Whatever today brings, own it. You have the strength, the heart, and the courage to make it a beautiful day.",
  },
  {
    number: 20,
    title: "Forever Yours",
    message:
      "Through every season, every storm, and every sunrise \u2014 I choose you. Today, tomorrow, and every day after that. Forever yours, Kriscel.",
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
        className={`fixed bottom-24 right-4 left-4 md:left-auto md:right-6 md:w-[400px] z-50 transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
          isOpen
            ? "opacity-100 translate-y-0 scale-100"
            : "opacity-0 translate-y-8 scale-90 pointer-events-none"
        }`}
      >
        <div className="bg-card rounded-2xl shadow-2xl border border-border overflow-hidden max-h-[70vh] flex flex-col">
          {/* Header */}
          <div className="px-5 pt-5 pb-3 text-center border-b border-border shrink-0">
            <h3 className="font-serif text-2xl text-primary">
              20 Words For You
            </h3>
            <p className="font-sans text-xs text-muted-foreground mt-1 tracking-wide">
              Tap a number to reveal a message
            </p>
          </div>

          {/* Content */}
          <div className="p-4 overflow-y-auto flex-1">
            {selectedCard === null ? (
              /* 4x5 Grid */
              <div className="grid grid-cols-4 gap-2.5">
                {encouragements.map((item, index) => {
                  const isRevealed = revealedCards.has(index)
                  return (
                    <button
                      key={index}
                      onClick={() => handleCardClick(index)}
                      className={`relative aspect-square rounded-xl flex flex-col items-center justify-center gap-0.5 transition-all duration-300 hover:scale-105 active:scale-95 ${
                        isRevealed
                          ? "bg-primary/10 border-2 border-primary/30"
                          : "bg-secondary border-2 border-border hover:border-primary/40 hover:bg-primary/5"
                      }`}
                    >
                      <span
                        className={`font-serif text-2xl leading-none ${
                          isRevealed ? "text-primary" : "text-foreground"
                        }`}
                      >
                        {item.number}
                      </span>
                      {isRevealed && (
                        <svg
                          width="10"
                          height="10"
                          viewBox="0 0 24 24"
                          fill="var(--primary)"
                          className="absolute top-1.5 right-1.5"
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
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <span className="font-serif text-2xl text-primary">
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
          <div className="px-5 pb-4 pt-2 border-t border-border shrink-0">
            <div className="flex items-center justify-between text-xs text-muted-foreground font-sans">
              <span>
                {revealedCards.size} of {encouragements.length} revealed
              </span>
              <div className="flex gap-0.5 flex-wrap max-w-[160px] justify-end">
                {encouragements.map((_, i) => (
                  <span
                    key={i}
                    className={`w-1.5 h-1.5 rounded-full transition-colors duration-300 ${
                      revealedCards.has(i) ? "bg-primary" : "bg-border"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
