"use client"

import { useEffect, useRef, useState } from "react"
import {
  PLANE_FPS,
  PLANE_FRAMES,
  PLANE_VIEWBOX,
  planeFrame,
} from "@/lib/paper-plane"

/**
 * Stop-motion paper airplane hovering at the end of its brush-stroke trail. Plays only
 * while on screen, and stays a still drawing when reduced motion is requested.
 */
export function PaperPlane({ className = "" }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null)
  const [frame, setFrame] = useState(0)

  useEffect(() => {
    const svg = ref.current
    if (!svg) return
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    let timer: ReturnType<typeof setInterval> | undefined
    let onScreen = false

    const update = () => {
      clearInterval(timer)
      if (reduced.matches) {
        setFrame(0)
      } else if (onScreen) {
        timer = setInterval(() => setFrame((n) => (n + 1) % PLANE_FRAMES), 1000 / PLANE_FPS)
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting
      update()
    })
    observer.observe(svg)
    reduced.addEventListener("change", update)

    return () => {
      clearInterval(timer)
      observer.disconnect()
      reduced.removeEventListener("change", update)
    }
  }, [])

  const { dashes, wings, keel, transform } = planeFrame(frame)

  return (
    <svg
      ref={ref}
      viewBox={PLANE_VIEWBOX}
      className={`overflow-visible text-[#2C4061] ${className}`}
      aria-hidden="true"
    >
      {dashes.map((d, i) => (
        <path key={i} d={d} fill="currentColor" />
      ))}
      <g transform={transform} stroke="currentColor" strokeWidth={3.6} strokeLinejoin="round">
        <path d={keel} fill="#C9D3DC" />
        <path d={wings} fill="#FBFAF7" />
      </g>
    </svg>
  )
}
