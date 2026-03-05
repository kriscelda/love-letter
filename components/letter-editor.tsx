"use client"

import { useState } from "react"
import { Heart, X, Pen, RotateCcw } from "lucide-react"

const defaultMessage = `My Dearest,

Every moment with you feels like a page
from the most beautiful love story
ever written. Your smile is the sunrise
that warms my soul, and your laughter
is the melody my heart dances to.

In a world of billions, my heart chose
you \u2014 not by chance, but by a love so
deep it feels written in the stars.

You are my today and all of my
tomorrows. Every love story is beautiful,
but ours is my favorite.

Happy Valentine\u2019s Day, my love.

Forever & Always,
Your Valentine`

interface LetterEditorProps {
  onSave: (message: string) => void
  onClose: () => void
  currentMessage: string | null
}

export function LetterEditor({ onSave, onClose, currentMessage }: LetterEditorProps) {
  const [text, setText] = useState(currentMessage ?? defaultMessage)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4" role="dialog" aria-modal="true" aria-label="Write your letter">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-foreground/40 backdrop-blur-sm" onClick={onClose} />

      {/* Editor panel */}
      <div className="relative w-full max-w-lg bg-[var(--paper)] rounded-lg shadow-2xl border border-border overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <div className="flex items-center gap-2">
            <Pen className="w-4 h-4 text-primary" />
            <h2 className="font-serif text-xl text-primary">Write Your Letter</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-secondary transition-colors"
            aria-label="Close editor"
          >
            <X className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>

        {/* Textarea */}
        <div className="p-6">
          <div className="relative">
            {/* Paper lines background */}
            <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
              {Array.from({ length: 30 }).map((_, i) => (
                <div
                  key={i}
                  className="border-b border-[var(--accent)]/10"
                  style={{ height: "28px" }}
                />
              ))}
            </div>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="relative z-10 w-full h-72 bg-transparent resize-none outline-none font-sans text-base text-foreground font-light leading-7 tracking-wide"
              placeholder="Pour your heart out..."
              autoFocus
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-border bg-secondary/30">
          <button
            onClick={() => setText(defaultMessage)}
            className="flex items-center gap-2 px-3 py-2 text-sm font-sans text-muted-foreground hover:text-foreground transition-colors rounded-md hover:bg-secondary"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
          <button
            onClick={() => {
              onSave(text)
              onClose()
            }}
            className="flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground rounded-md font-sans text-sm hover:bg-primary/90 transition-colors shadow-md"
          >
            <Heart className="w-3.5 h-3.5" />
            Seal with Love
          </button>
        </div>
      </div>
    </div>
  )
}
