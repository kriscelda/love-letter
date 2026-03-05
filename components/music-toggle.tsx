"use client"

import { useState, useRef, useEffect, useCallback } from "react"
import { Volume2, VolumeX } from "lucide-react"

export function MusicToggle() {
  const [playing, setPlaying] = useState(false)
  const audioContextRef = useRef<AudioContext | null>(null)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const melody = [
    { freq: 523.25, dur: 400 },
    { freq: 659.25, dur: 400 },
    { freq: 783.99, dur: 600 },
    { freq: 659.25, dur: 300 },
    { freq: 783.99, dur: 300 },
    { freq: 880.0, dur: 600 },
    { freq: 783.99, dur: 400 },
    { freq: 659.25, dur: 400 },
    { freq: 523.25, dur: 800 },
  ]

  const playNote = useCallback(
    (ctx: AudioContext, freq: number, startTime: number, dur: number) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()

      osc.type = "sine"
      osc.frequency.value = freq
      osc.connect(gain)
      gain.connect(ctx.destination)

      gain.gain.setValueAtTime(0, startTime)
      gain.gain.linearRampToValueAtTime(0.08, startTime + 0.05)
      gain.gain.linearRampToValueAtTime(0.06, startTime + dur / 1000 - 0.1)
      gain.gain.linearRampToValueAtTime(0, startTime + dur / 1000)

      osc.start(startTime)
      osc.stop(startTime + dur / 1000)
    },
    []
  )

  const playMelody = useCallback(
    (ctx: AudioContext) => {
      let time = ctx.currentTime + 0.1
      for (const note of melody) {
        playNote(ctx, note.freq, time, note.dur)
        time += note.dur / 1000
      }
    },
    [melody, playNote]
  )

  const toggle = useCallback(() => {
    if (playing) {
      if (intervalRef.current) clearInterval(intervalRef.current)
      if (audioContextRef.current) audioContextRef.current.close()
      audioContextRef.current = null
      intervalRef.current = null
      setPlaying(false)
    } else {
      const ctx = new AudioContext()
      audioContextRef.current = ctx
      playMelody(ctx)
      intervalRef.current = setInterval(() => {
        if (audioContextRef.current && audioContextRef.current.state !== "closed") {
          playMelody(audioContextRef.current)
        }
      }, 5200)
      setPlaying(true)
    }
  }, [playing, playMelody])

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
      if (audioContextRef.current) audioContextRef.current.close()
    }
  }, [])

  return (
    <button
      onClick={toggle}
      className={`fixed top-4 right-4 z-40 p-3 rounded-full border transition-all duration-300 shadow-md ${
        playing
          ? "bg-primary text-primary-foreground border-primary shadow-primary/20"
          : "bg-[var(--paper)] text-muted-foreground border-border hover:border-primary hover:text-primary"
      }`}
      aria-label={playing ? "Mute music" : "Play music"}
    >
      {playing ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
      {playing && (
        <span className="absolute inset-0 rounded-full animate-ping bg-primary/20 pointer-events-none" />
      )}
    </button>
  )
}
