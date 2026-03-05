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
      <div
        className="relative w-[340px] md:w-[480px] lg:w-[560px] cursor-pointer"
        style={{ perspective: "1200px" }}
      >
        {/* Letter that slides out */}
        <div
          className={`absolute left-[8%] right-[8%] transition-all ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
            state === "open"
              ? "duration-1000 -translate-y-[80%] opacity-100 z-30"
              : "duration-700 translate-y-0 opacity-0 z-10"
          }`}
          style={{ top: "15%" }}
        >
          <div className="bg-[var(--paper)] rounded-sm shadow-2xl border border-[var(--border)]">
            <LetterContent visible={state === "open"} customMessage={customMessage} />
          </div>
        </div>

        {/* Envelope body (clickable area) */}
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
            viewBox="0 0 560 360"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-auto filter drop-shadow-xl"
          >
            {/* Envelope back rectangle */}
            <rect
              x="0"
              y="0"
              width="560"
              height="360"
              rx="12"
              fill="var(--envelope)"
            />

            {/* Inner liner */}
            <rect
              x="10"
              y="10"
              width="540"
              height="340"
              rx="8"
              fill="var(--envelope-liner)"
              opacity="0.15"
            />

            {/* Bottom fold (front face of envelope) */}
            <path
              d="M0 160 L280 340 L560 160 L560 360 Q560 360 548 360 L12 360 Q0 360 0 348 Z"
              fill="var(--envelope)"
            />
            {/* Bottom fold highlight */}
            <path
              d="M8 168 L280 330 L552 168 L552 352 Q552 356 548 356 L12 356 Q8 356 8 352 Z"
              fill="var(--envelope-dark)"
              opacity="0.15"
            />

            {/* Left inner fold */}
            <path
              d="M0 0 Q0 0 0 12 L0 348 Q0 360 12 360 L280 340 Z"
              fill="var(--envelope)"
              opacity="0.6"
            />
            {/* Right inner fold */}
            <path
              d="M560 0 Q560 0 560 12 L560 348 Q560 360 548 360 L280 340 Z"
              fill="var(--envelope-dark)"
              opacity="0.4"
            />

            {/* Front face: bottom triangle that overlaps */}
            <path
              d="M0 160 L280 350 L560 160 L560 348 Q560 360 548 360 L12 360 Q0 360 0 348 Z"
              fill="var(--envelope)"
            />
            {/* Subtle shadow line along the fold */}
            <path
              d="M0 160 L280 350 L560 160"
              stroke="var(--envelope-dark)"
              strokeWidth="1"
              opacity="0.25"
              fill="none"
            />
          </svg>

          {/* Top flap - hinges from top, rotates open */}
          <div
            className="absolute top-0 left-0 right-0 z-30"
            style={{
              transformOrigin: "top center",
              transform:
                state === "sealed"
                  ? "rotateX(0deg)"
                  : "rotateX(180deg)",
              transition: "transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)",
              backfaceVisibility: "hidden",
            }}
          >
            <svg
              viewBox="0 0 560 200"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-auto"
            >
              {/* Flap outer shape */}
              <path
                d="M0 0 Q0 0 12 0 L548 0 Q560 0 560 0 L280 190 Z"
                fill="var(--envelope-dark)"
              />
              {/* Flap inner highlight */}
              <path
                d="M8 4 L548 4 Q556 4 556 4 L280 180 Z"
                fill="var(--envelope)"
                opacity="0.7"
              />
              {/* Subtle fold line at the hinge */}
              <line
                x1="0" y1="1" x2="560" y2="1"
                stroke="var(--envelope-dark)"
                strokeWidth="2"
                opacity="0.3"
              />
            </svg>
          </div>

          {/* Wax seal - sits on top of flap meeting point */}
          <div
            className={`absolute left-1/2 -translate-x-1/2 z-40 transition-all duration-500 ${
              state === "sealed"
                ? "opacity-100 scale-100"
                : "opacity-0 scale-75"
            }`}
            style={{ top: "38%" }}
          >
            <WaxSeal />
          </div>
        </div>

        {/* "To" text on envelope front */}
        <div
          className={`absolute z-30 left-1/2 -translate-x-1/2 text-center transition-all duration-500 ${
            state === "sealed"
              ? "opacity-100"
              : "opacity-0"
          }`}
          style={{ bottom: "18%" }}
        >
          <p className="font-serif text-2xl md:text-3xl text-[var(--paper)] drop-shadow-md">
            To: Aivan Sanchez
          </p>
          <p className="font-sans text-xs md:text-sm text-[var(--paper)]/70 mt-1 font-light tracking-widest uppercase">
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
