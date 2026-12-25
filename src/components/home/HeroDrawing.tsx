"use client"

import { useRef, useState, type PointerEvent } from "react"
import { AcademyFloor, ArenaFloor, CareersFloor } from "@/components/home/drawings"
import { ARENA, CAREERS, EDU } from "@/lib/site"
import { cn } from "@/lib/utils"

// Top floor first; drawn bottom up so upper floors cover lower ones.
const FLOORS = [
  { name: "Careers", platform: CAREERS, Floor: CareersFloor, y: 105 },
  { name: "Arena", platform: ARENA, Floor: ArenaFloor, y: 300 },
  { name: "Academy", platform: EDU, Floor: AcademyFloor, y: 495 },
]

/**
 * The hero drawing: LumoraSpace as a building in exploded axonometric, one floor per platform. Moving
 * the mouse left to right pulls the floors apart, a drafting crosshair follows it, and each floor is a
 * link that stays inked while the others recede.
 */
export function HeroDrawing({ className }: { className?: string }) {
  const frame = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState<string | null>(null)

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const node = frame.current
    if (!node || event.pointerType !== "mouse") return
    const box = node.getBoundingClientRect()
    const x = event.clientX - box.left
    node.style.setProperty("--x", `${x}px`)
    node.style.setProperty("--y", `${event.clientY - box.top}px`)
    node.style.setProperty("--spread", String(x / box.width))
  }

  return (
    <div
      ref={frame}
      onPointerMove={onPointerMove}
      onPointerLeave={() => frame.current?.style.setProperty("--spread", "0")}
      className={cn("group/frame relative overflow-hidden", className)}
    >
      <svg
        role="group"
        aria-label="LumoraSpace drawn as a building with three floors: Careers, Arena and Academy"
        viewBox="-330 -9 660 800"
        className="mx-auto block max-h-[800px] w-full fill-ls-surface lg:absolute lg:inset-6 lg:h-[calc(100%-3rem)] lg:max-h-none lg:w-[calc(100%-3rem)]"
        strokeWidth={1}
        strokeLinejoin="round"
      >
        {/* Setting-out lines through the corners of every floor. */}
        <path d="M-225.17 200V660M225.17 200V660M0 340V780" className="stroke-ls-rule" strokeDasharray="2 5" />
        {[...FLOORS].reverse().map(({ name, platform, Floor, y }) => {
          const index = FLOORS.findIndex((floor) => floor.name === name)
          return (
            <a
              key={name}
              href={platform.home}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${platform.name} (opens in a new tab)`}
              onPointerEnter={() => setActive(name)}
              onPointerLeave={() => setActive(null)}
              onFocus={() => setActive(name)}
              onBlur={() => setActive(null)}
              className="group/floor outline-none transition-transform duration-500 ease-out"
              style={{ transform: `translateY(calc(var(--spread, 0) * ${(index - 1) * 20}px))` }}
            >
              <g
                transform={`translate(0 ${y})`}
                className={cn(
                  "transition-[stroke] duration-300 group-focus-visible/floor:[stroke-width:2]",
                  active && active !== name ? "stroke-ls-rule" : "stroke-ls-ink",
                )}
              >
                <Floor />
                <polyline pathLength={1} className="ls-trace" points="225.17,130 322,130" />
                <text
                  x={322}
                  y={120}
                  textAnchor="end"
                  stroke="none"
                  className={cn("text-[17px] max-sm:text-[24px] transition-[fill] duration-300", active && active !== name ? "fill-ls-slate" : "fill-ls-ink")}
                >
                  {name}
                </text>
              </g>
            </a>
          )
        })}
      </svg>
      {/* Crosshair. Hidden until a mouse is over the frame. */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 w-px translate-x-[var(--x,0)] bg-ls-ink/25 opacity-0 transition-opacity group-hover/frame:opacity-100"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px translate-y-[var(--y,0)] bg-ls-ink/25 opacity-0 transition-opacity group-hover/frame:opacity-100"
      />
    </div>
  )
}
