"use client"

import { useState } from "react"
import { Envelope } from "@/components/envelope"
import { FloatingHearts } from "@/components/floating-hearts"
import { CursorSparkles } from "@/components/cursor-sparkles"
import { MusicToggle } from "@/components/music-toggle"
import { LetterEditor } from "@/components/letter-editor"
import { Pen } from "lucide-react"

export default function Home() {
  const [customMessage, setCustomMessage] = useState<string | null>(null)
  const [editorOpen, setEditorOpen] = useState(false)

  return (
    <main className="relative min-h-screen bg-background overflow-hidden flex flex-col items-center justify-center px-4 py-12">
      <FloatingHearts />
      <CursorSparkles />
      <MusicToggle />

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
        <Envelope customMessage={customMessage} />
      </div>

      {/* Write your own button */}
      <div className="relative z-10 mt-8">
        <button
          onClick={() => setEditorOpen(true)}
          className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-border bg-[var(--paper)] text-muted-foreground hover:text-primary hover:border-primary transition-all duration-300 font-sans text-sm tracking-wide shadow-md hover:shadow-lg"
        >
          <Pen className="w-4 h-4" />
          Write your own letter
        </button>
      </div>

      {/* Footer */}
      <footer className="relative z-10 mt-12 text-center">
        <p className="font-sans text-xs text-muted-foreground/60 tracking-widest uppercase">
          Click anywhere for hearts
        </p>
      </footer>

      {/* Editor */}
      {editorOpen && (
        <LetterEditor
          currentMessage={customMessage}
          onSave={setCustomMessage}
          onClose={() => setEditorOpen(false)}
        />
      )}
    </main>
  )
}
