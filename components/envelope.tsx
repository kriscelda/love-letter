"use client"

import { useState, useCallback } from "react"
import { WaxSeal } from "./wax-seal"
import { LetterContent } from "./letter-content"

type EnvelopeState = "sealed" | "opening" | "open"

interface EnvelopeProps {
  customMessage?: string | null
}

export function Envelope({ customMessage }: EnvelopeProps) {
  const [state, setState] = useState<EnvelopeState>("sealed")

  const handleOpen = useCallback(() => {
    if (state !== "sealed") return
    setState("opening")
    setTimeout(() => setState("open"), 1200)
  }, [state])

  const handleClose = useCallback(() => {
    if (state !== "open") return
    setState("sealed")
  }, [state])

  return (
    <div className="flex flex-col items-center gap-8">
      {/* Envelope */}
      <div
        className="relative w-[340px] md:w-[480px] lg:w-[560px] cursor-pointer"
        style={{ perspective: "1200px" }}
      >
        {/* Letter that slides out */}
        <div
          className={`absolute left-[5%] right-[5%] transition-all ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
            state === "open"
              ? "duration-1000 -translate-y-[85%] opacity-100 z-30"
              : "duration-700 translate-y-0 opacity-0 z-10"
          }`}
          style={{
            top: "20%",
          }}
        >
          <div className="bg-[var(--paper)] rounded-sm shadow-2xl border border-[var(--border)]">
            <LetterContent visible={state === "open"} customMessage={customMessage} />
          </div>
        </div>

        {/* Envelope body */}
        <div
          className={`relative z-20 transition-transform duration-700 ${
            state === "open" ? "translate-y-0" : ""
          }`}
          onClick={state === "sealed" ? handleOpen : undefined}
          role={state === "sealed" ? "button" : undefined}
          tabIndex={state === "sealed" ? 0 : undefined}
          aria-label={state === "sealed" ? "Open the love letter" : undefined}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault()
              handleOpen()
            }
          }}
        >
          <svg
            viewBox="0 0 560 380"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-auto drop-shadow-xl"
          >
            {/* Envelope back */}
            <rect x="0" y="60" width="560" height="320" rx="8" fill="var(--envelope)" />

            {/* Envelope liner pattern */}
            <rect x="12" y="72" width="536" height="296" rx="4" fill="var(--envelope-liner)" opacity="0.3" />

            {/* Bottom flap (decorative triangles for depth) */}
            <path d="M0 380 L280 220 L560 380 Z" fill="var(--envelope-dark)" />
            <path d="M0 380 L280 240 L560 380 Z" fill="var(--envelope)" />

            {/* Left side fold */}
            <path d="M0 60 L0 380 L280 240 Z" fill="var(--envelope)" opacity="0.9" />
            {/* Right side fold */}
            <path d="M560 60 L560 380 L280 240 Z" fill="var(--envelope-dark)" opacity="0.85" />
          </svg>

          {/* Top flap - this opens */}
          <div
            className="absolute top-0 left-0 right-0 z-30"
            style={{
              transformOrigin: "top center",
              transform:
                state === "sealed"
                  ? "rotateX(0deg)"
                  : "rotateX(180deg)",
              transition: "transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)",
            }}
          >
            <svg
              viewBox="0 0 560 200"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-auto"
            >
              {/* Flap triangle */}
              <path
                d="M0 0 L280 180 L560 0 Z"
                fill="var(--envelope-dark)"
              />
              <path
                d="M4 2 L280 170 L556 2 Z"
                fill="var(--envelope)"
                opacity="0.7"
              />
            </svg>
          </div>

          {/* Wax seal */}
          <div
            className={`absolute left-1/2 -translate-x-1/2 z-40 transition-all duration-500 ${
              state === "sealed"
                ? "opacity-100 scale-100 top-[12%]"
                : "opacity-0 scale-75 top-[5%]"
            }`}
          >
            <WaxSeal />
          </div>
        </div>

        {/* "To: You" text on envelope */}
        <div
          className={`absolute z-30 left-1/2 -translate-x-1/2 text-center transition-all duration-500 ${
            state === "sealed"
              ? "opacity-100 bottom-[28%]"
              : "opacity-0 bottom-[32%]"
          }`}
        >
          <p className="font-serif text-2xl md:text-3xl text-[var(--paper)] drop-shadow-md">
            To: You
          </p>
          <p className="font-sans text-sm text-[var(--paper)]/70 mt-1 font-light tracking-widest uppercase">
            {"Happy Valentine's Day"}
          </p>
        </div>
      </div>

      {/* CTA text */}
      <div className="text-center">
        {state === "sealed" && (
          <p className="font-sans text-muted-foreground text-sm md:text-base animate-pulse font-light tracking-widest">
            Click the envelope to open
          </p>
        )}
        {state === "opening" && (
          <p className="font-serif text-primary text-lg md:text-xl">
            Opening with love...
          </p>
        )}
        {state === "open" && (
          <button
            onClick={handleClose}
            className="font-sans text-sm text-muted-foreground hover:text-primary transition-colors underline underline-offset-4 tracking-wide"
          >
            Seal the letter again
          </button>
        )}
      </div>
    </div>
  )
}
