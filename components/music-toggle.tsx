"use client"

import { useState, useRef, useEffect, useCallback } from "react"
import { Volume2, VolumeX } from "lucide-react"

// "When I Met You" by APO Hiking Society - Verse 1 melody in Bb Major
// Notes transcribed from the original: A# A F / C D# F F# G# F# F ...
const melodyNotes = [
  // "There I was an empty piece of a shell"
  { note: "A#4", dur: 300 },
  { note: "A4", dur: 300 },
  { note: "F4", dur: 400 },
  { note: "REST", dur: 150 },
  { note: "C4", dur: 250 },
  { note: "D#4", dur: 250 },
  { note: "F4", dur: 250 },
  { note: "F#4", dur: 250 },
  { note: "G#4", dur: 350 },
  { note: "F#4", dur: 250 },
  { note: "F4", dur: 500 },
  { note: "REST", dur: 300 },

  // "Just mindin' my own world"
  { note: "C4", dur: 250 },
  { note: "D#4", dur: 250 },
  { note: "F4", dur: 250 },
  { note: "F#4", dur: 250 },
  { note: "G#4", dur: 400 },
  { note: "F#4", dur: 300 },
  { note: "F4", dur: 500 },
  { note: "REST", dur: 300 },

  // "Without even knowin'"
  { note: "F4", dur: 250 },
  { note: "F4", dur: 200 },
  { note: "G4", dur: 250 },
  { note: "A4", dur: 300 },
  { note: "A#4", dur: 300 },
  { note: "A#4", dur: 400 },
  { note: "REST", dur: 200 },

  // "What love and life were all about"
  { note: "D4", dur: 250 },
  { note: "C4", dur: 250 },
  { note: "C4", dur: 250 },
  { note: "G4", dur: 250 },
  { note: "G4", dur: 250 },
  { note: "G4", dur: 300 },
  { note: "F4", dur: 300 },
  { note: "F4", dur: 600 },
  { note: "REST", dur: 400 },

  // "Then you came"
  { note: "A#4", dur: 300 },
  { note: "A4", dur: 300 },
  { note: "F4", dur: 500 },
  { note: "REST", dur: 200 },

  // "You brought me out of the shell"
  { note: "C4", dur: 250 },
  { note: "D#4", dur: 250 },
  { note: "F4", dur: 250 },
  { note: "F#4", dur: 250 },
  { note: "G#4", dur: 350 },
  { note: "F#4", dur: 250 },
  { note: "F4", dur: 500 },
  { note: "REST", dur: 300 },

  // "You gave the world to me"
  { note: "C4", dur: 250 },
  { note: "D#4", dur: 250 },
  { note: "F4", dur: 250 },
  { note: "F#4", dur: 250 },
  { note: "G#4", dur: 400 },
  { note: "F#4", dur: 300 },
  { note: "F4", dur: 500 },
  { note: "REST", dur: 300 },

  // "And before I knew"
  { note: "F4", dur: 250 },
  { note: "F4", dur: 200 },
  { note: "F4", dur: 200 },
  { note: "G4", dur: 300 },
  { note: "A4", dur: 300 },
  { note: "A#4", dur: 400 },
  { note: "REST", dur: 200 },

  // "There I was so in love with you"
  { note: "D4", dur: 250 },
  { note: "D4", dur: 200 },
  { note: "C4", dur: 250 },
  { note: "G4", dur: 250 },
  { note: "G4", dur: 250 },
  { note: "G4", dur: 300 },
  { note: "F4", dur: 300 },
  { note: "F4", dur: 700 },
  { note: "REST", dur: 500 },

  // Chorus: "You gave me a reason for my being"
  { note: "D5", dur: 250 },
  { note: "D5", dur: 250 },
  { note: "F5", dur: 300 },
  { note: "D5", dur: 250 },
  { note: "C5", dur: 450 },
  { note: "A#4", dur: 250 },
  { note: "D5", dur: 250 },
  { note: "D5", dur: 250 },
  { note: "C5", dur: 400 },
  { note: "A#4", dur: 200 },
  { note: "G4", dur: 250 },
  { note: "A#4", dur: 500 },
  { note: "REST", dur: 300 },

  // "And I love what I'm feelin'"
  { note: "C5", dur: 250 },
  { note: "D5", dur: 250 },
  { note: "D#5", dur: 400 },
  { note: "D5", dur: 300 },
  { note: "D#5", dur: 250 },
  { note: "D5", dur: 250 },
  { note: "C5", dur: 400 },
  { note: "A#4", dur: 200 },
  { note: "G4", dur: 250 },
  { note: "A#4", dur: 600 },
  { note: "REST", dur: 600 },
]

const noteFrequencies: Record<string, number> = {
  C4: 261.63, "C#4": 277.18, D4: 293.66, "D#4": 311.13, E4: 329.63,
  F4: 349.23, "F#4": 369.99, G4: 392.0, "G#4": 415.3, A4: 440.0,
  "A#4": 466.16, B4: 493.88,
  C5: 523.25, "C#5": 554.37, D5: 587.33, "D#5": 622.25, E5: 659.25,
  F5: 698.46, "F#5": 739.99, G5: 783.99, "G#5": 830.61, A5: 880.0,
  "A#5": 932.33, B5: 987.77,
}

export function MusicToggle() {
  const [playing, setPlaying] = useState(false)
  const audioContextRef = useRef<AudioContext | null>(null)
  const schedulerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const stoppedRef = useRef(false)

  const playNote = useCallback(
    (ctx: AudioContext, freq: number, startTime: number, dur: number) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()

      // Use a softer triangle wave for romantic feel
      osc.type = "triangle"
      osc.frequency.value = freq
      osc.connect(gain)
      gain.connect(ctx.destination)

      const durSec = dur / 1000
      gain.gain.setValueAtTime(0, startTime)
      gain.gain.linearRampToValueAtTime(0.07, startTime + 0.04)
      gain.gain.setValueAtTime(0.07, startTime + durSec * 0.6)
      gain.gain.linearRampToValueAtTime(0, startTime + durSec)

      osc.start(startTime)
      osc.stop(startTime + durSec + 0.05)
    },
    []
  )

  const scheduleMelody = useCallback(
    (ctx: AudioContext) => {
      let time = ctx.currentTime + 0.1
      let totalDuration = 0

      for (const { note, dur } of melodyNotes) {
        if (note !== "REST") {
          const freq = noteFrequencies[note]
          if (freq) {
            playNote(ctx, freq, time, dur)
          }
        }
        time += dur / 1000
        totalDuration += dur
      }

      return totalDuration
    },
    [playNote]
  )

  const loopMelody = useCallback(
    (ctx: AudioContext) => {
      if (stoppedRef.current) return
      const duration = scheduleMelody(ctx)
      schedulerRef.current = setTimeout(() => {
        if (!stoppedRef.current && ctx.state !== "closed") {
          loopMelody(ctx)
        }
      }, duration + 1500) // 1.5s pause between loops
    },
    [scheduleMelody]
  )

  const toggle = useCallback(() => {
    if (playing) {
      stoppedRef.current = true
      if (schedulerRef.current) clearTimeout(schedulerRef.current)
      if (audioContextRef.current) audioContextRef.current.close()
      audioContextRef.current = null
      schedulerRef.current = null
      setPlaying(false)
    } else {
      stoppedRef.current = false
      const ctx = new AudioContext()
      audioContextRef.current = ctx
      loopMelody(ctx)
      setPlaying(true)
    }
  }, [playing, loopMelody])

  useEffect(() => {
    return () => {
      stoppedRef.current = true
      if (schedulerRef.current) clearTimeout(schedulerRef.current)
      if (audioContextRef.current) audioContextRef.current.close()
    }
  }, [])

  return (
    <button
      onClick={toggle}
      className={`fixed top-4 right-4 z-40 flex items-center gap-2 px-4 py-2.5 rounded-full border transition-all duration-300 shadow-md ${
        playing
          ? "bg-primary text-primary-foreground border-primary shadow-primary/20"
          : "bg-[var(--paper)] text-muted-foreground border-border hover:border-primary hover:text-primary"
      }`}
      aria-label={playing ? "Mute music" : "Play When I Met You"}
    >
      {playing ? (
        <Volume2 className="w-5 h-5" />
      ) : (
        <VolumeX className="w-5 h-5" />
      )}
      <span className="font-sans text-xs tracking-wide hidden md:inline">
        {playing ? "When I Met You" : "Play Music"}
      </span>
      {playing && (
        <span className="absolute inset-0 rounded-full animate-ping bg-primary/20 pointer-events-none" />
      )}
    </button>
  )
}
