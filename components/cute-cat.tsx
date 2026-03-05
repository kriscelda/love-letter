"use client"

import { useState, useEffect } from "react"

interface CuteCatProps {
  blink?: boolean
  sad?: boolean
}

export function CuteCat({ blink = true, sad = false }: CuteCatProps) {
  const [isBlinking, setIsBlinking] = useState(false)

  useEffect(() => {
    if (!blink) return
    const interval = setInterval(() => {
      setIsBlinking(true)
      setTimeout(() => setIsBlinking(false), 200)
    }, 3000 + Math.random() * 2000)
    return () => clearInterval(interval)
  }, [blink])

  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-48 h-48 md:w-64 md:h-64 drop-shadow-lg"
      aria-label={sad ? "Sad cute cat" : "Cute cat"}
    >
      {/* Body */}
      <ellipse cx="100" cy="145" rx="55" ry="45" fill="#fce4d6" />
      {/* Head */}
      <circle cx="100" cy="90" r="50" fill="#fce4d6" />
      {/* Left ear outer */}
      <polygon points="60,55 45,15 80,45" fill="#fce4d6" />
      {/* Right ear outer */}
      <polygon points="140,55 155,15 120,45" fill="#fce4d6" />
      {/* Left ear inner */}
      <polygon points="62,52 50,22 77,45" fill="#f5a0b0" />
      {/* Right ear inner */}
      <polygon points="138,52 150,22 123,45" fill="#f5a0b0" />

      {/* Eyes */}
      {sad ? (
        <>
          {/* Sad eyes - looking down with tears */}
          <ellipse cx="80" cy="85" rx="7" ry={isBlinking ? 1 : 8} fill="#3d1f1f">
            <animate
              attributeName="ry"
              values="8;8;1;8;8"
              dur="4s"
              repeatCount="indefinite"
            />
          </ellipse>
          <ellipse cx="120" cy="85" rx="7" ry={isBlinking ? 1 : 8} fill="#3d1f1f">
            <animate
              attributeName="ry"
              values="8;8;1;8;8"
              dur="4s"
              repeatCount="indefinite"
            />
          </ellipse>
          {/* Eye highlights */}
          <circle cx="77" cy="82" r="2.5" fill="white" />
          <circle cx="117" cy="82" r="2.5" fill="white" />
          {/* Tears */}
          <ellipse cx="74" cy="98" rx="3" ry="5" fill="#87CEEB" opacity="0.7">
            <animate
              attributeName="cy"
              values="98;108;98"
              dur="2s"
              repeatCount="indefinite"
            />
            <animate
              attributeName="opacity"
              values="0.7;0.3;0.7"
              dur="2s"
              repeatCount="indefinite"
            />
          </ellipse>
          <ellipse cx="126" cy="102" rx="3" ry="5" fill="#87CEEB" opacity="0.7">
            <animate
              attributeName="cy"
              values="102;112;102"
              dur="2.5s"
              repeatCount="indefinite"
            />
            <animate
              attributeName="opacity"
              values="0.7;0.3;0.7"
              dur="2.5s"
              repeatCount="indefinite"
            />
          </ellipse>
        </>
      ) : (
        <>
          {/* Happy eyes */}
          <ellipse cx="80" cy="85" rx="7" ry={isBlinking ? 1 : 8} fill="#3d1f1f" />
          <ellipse cx="120" cy="85" rx="7" ry={isBlinking ? 1 : 8} fill="#3d1f1f" />
          {/* Eye sparkles */}
          <circle cx="77" cy="82" r="3" fill="white" />
          <circle cx="117" cy="82" r="3" fill="white" />
          <circle cx="83" cy="87" r="1.5" fill="white" />
          <circle cx="123" cy="87" r="1.5" fill="white" />
        </>
      )}

      {/* Nose */}
      <ellipse cx="100" cy="97" rx="4" ry="3" fill="#f5a0b0" />

      {/* Mouth */}
      {sad ? (
        <path
          d="M90 107 Q100 101 110 107"
          stroke="#3d1f1f"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
      ) : (
        <>
          <path
            d="M93 102 Q100 110 107 102"
            stroke="#3d1f1f"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
          <line
            x1="100"
            y1="97"
            x2="100"
            y2="104"
            stroke="#3d1f1f"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </>
      )}

      {/* Whiskers */}
      <line x1="55" y1="90" x2="75" y2="95" stroke="#d4896a" strokeWidth="1" opacity="0.5" />
      <line x1="53" y1="98" x2="74" y2="100" stroke="#d4896a" strokeWidth="1" opacity="0.5" />
      <line x1="55" y1="106" x2="75" y2="104" stroke="#d4896a" strokeWidth="1" opacity="0.5" />
      <line x1="145" y1="90" x2="125" y2="95" stroke="#d4896a" strokeWidth="1" opacity="0.5" />
      <line x1="147" y1="98" x2="126" y2="100" stroke="#d4896a" strokeWidth="1" opacity="0.5" />
      <line x1="145" y1="106" x2="125" y2="104" stroke="#d4896a" strokeWidth="1" opacity="0.5" />

      {/* Blush */}
      <ellipse cx="68" cy="100" rx="10" ry="6" fill="#f5a0b0" opacity="0.35" />
      <ellipse cx="132" cy="100" rx="10" ry="6" fill="#f5a0b0" opacity="0.35" />

      {/* Paws */}
      <ellipse cx="75" cy="178" rx="16" ry="10" fill="#fce4d6" />
      <ellipse cx="125" cy="178" rx="16" ry="10" fill="#fce4d6" />
      {/* Paw pads */}
      <circle cx="70" cy="178" r="3" fill="#f5a0b0" opacity="0.4" />
      <circle cx="80" cy="178" r="3" fill="#f5a0b0" opacity="0.4" />
      <circle cx="120" cy="178" r="3" fill="#f5a0b0" opacity="0.4" />
      <circle cx="130" cy="178" r="3" fill="#f5a0b0" opacity="0.4" />

      {/* Tail */}
      <path
        d="M150 150 Q175 130 165 110 Q155 90 170 80"
        stroke="#fce4d6"
        strokeWidth="12"
        strokeLinecap="round"
        fill="none"
      >
        {!sad && (
          <animateTransform
            attributeName="transform"
            type="rotate"
            values="0 150 150;5 150 150;0 150 150;-5 150 150;0 150 150"
            dur="2s"
            repeatCount="indefinite"
          />
        )}
      </path>

      {/* Heart the cat is holding (only when happy) */}
      {!sad && (
        <g>
          <path
            d="M95 155 l-1.2-1.1C89.3 150.3 87 148.1 87 145.3c0-2.2 1.7-3.9 3.9-3.9 1.2 0 2.4.6 3.1 1.5.7-.9 1.9-1.5 3.1-1.5 2.2 0 3.9 1.7 3.9 3.9 0 2.8-2.3 5-5.8 8.6L95 155z"
            fill="var(--primary)"
          >
            <animateTransform
              attributeName="transform"
              type="scale"
              values="1;1.1;1;1.1;1"
              dur="1.5s"
              repeatCount="indefinite"
              additive="sum"
            />
          </path>
        </g>
      )}
    </svg>
  )
}
