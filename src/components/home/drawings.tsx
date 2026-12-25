import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

/**
 * Line drawings for the home page, all from one 30° axonometric projection: a 10 x 10 floor plate,
 * x running down-right, y down-left, z up. Faces are filled so nearer shapes hide the
 * lines behind them; draw back to front.
 */
const UNIT = 26
const COS = Math.cos(Math.PI / 6)
const round = (n: number) => Math.round(n * 100) / 100

type Point = [x: number, y: number, z: number]
const project = ([x, y, z]: Point) => `${round((x - y) * COS * UNIT)},${round(((x + y) / 2 - z) * UNIT)}`
const points = (...corners: Point[]) => corners.map(project).join(" ")

/** Joins every shape to the pen-stroke animation. Pair with pathLength={1}. */
const PEN = "ls-trace"

export function Box({ x, y, z = 0, w, d, h }: { x: number; y: number; z?: number; w: number; d: number; h: number }) {
  const [x2, y2, z2] = [x + w, y + d, z + h]
  return (
    <>
      <polygon pathLength={1} className={PEN} points={points([x, y2, z], [x2, y2, z], [x2, y2, z2], [x, y2, z2])} />
      <polygon pathLength={1} className={PEN} points={points([x2, y, z], [x2, y2, z], [x2, y2, z2], [x2, y, z2])} />
      <polygon pathLength={1} className={PEN} points={points([x, y, z2], [x2, y, z2], [x2, y2, z2], [x, y2, z2])} />
    </>
  )
}

/** The floor slab with its setting-out grid. */
export function Plate() {
  return (
    <>
      <Box x={0} y={0} z={-0.3} w={10} d={10} h={0.3} />
      <g opacity={0.28}>
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
          <polyline key={n} pathLength={1} className={PEN} points={points([n, 0, 0], [n, 10, 0])} />
        ))}
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
          <polyline key={n} pathLength={1} className={PEN} points={points([0, n, 0], [10, n, 0])} />
        ))}
      </g>
    </>
  )
}

/** A classroom: rows of desks facing a board. */
export function AcademyFloor() {
  return (
    <>
      <Plate />
      <Box x={2} y={0.7} w={6} d={0.2} h={2.3} />
      {[3, 4.7, 6.4, 8.1].map((y) => [1.4, 4.2, 7].map((x) => <Box key={`${x}-${y}`} x={x} y={y} w={1.6} d={0.75} h={0.65} />))}
    </>
  )
}

const TIERS = [
  { r: 4.6, z: 1.6 },
  { r: 3.8, z: 1.2 },
  { r: 3, z: 0.8 },
  { r: 2.2, z: 0.4 },
]

/** A plan circle projects to an ellipse with these radii. */
const radii = (r: number) => ({ rx: round(r * Math.SQRT2 * COS * UNIT), ry: round((r / Math.SQRT2) * UNIT) })

/** An amphitheatre: tiers stepping down to a stage. */
export function ArenaFloor() {
  const centre = 5 * UNIT
  const outer = radii(TIERS[0].r)
  const top = centre - TIERS[0].z * UNIT
  return (
    <>
      <Plate />
      <path
        pathLength={1}
        className={PEN}
        d={`M${-outer.rx},${round(top)}V${centre}A${outer.rx},${outer.ry} 0 0 0 ${outer.rx},${centre}V${round(top)}`}
      />
      {TIERS.map((tier, i) => {
        const inner = TIERS[i + 1]?.r ?? 1.5
        return (
          <g key={tier.r}>
            <ellipse pathLength={1} className={PEN} cx={0} cy={round(centre - tier.z * UNIT)} {...radii(tier.r)} />
            <ellipse pathLength={1} className={PEN} cx={0} cy={round(centre - tier.z * UNIT)} {...radii(inner)} />
          </g>
        )
      })}
      <ellipse pathLength={1} className={PEN} cx={0} cy={centre} {...radii(1.45)} />
      <Box x={4.6} y={4.6} w={0.8} d={0.8} h={0.7} />
    </>
  )
}

/** A stair climbing to an open door. */
export function CareersFloor() {
  const steps = [0, 1, 2, 3, 4, 5, 6]
  const landing = 3.15
  return (
    <>
      <Plate />
      <Box x={3} y={0.8} w={4} d={1.4} h={landing} />
      <Box x={3.5} y={1.2} z={landing} w={0.3} d={0.3} h={2.3} />
      <Box x={6.2} y={1.2} z={landing} w={0.3} d={0.3} h={2.3} />
      <Box x={3.5} y={1.2} z={landing + 2.3} w={3} d={0.3} h={0.3} />
      {steps.map((n) => (
        <Box key={n} x={3} y={2.2 + n} w={4} d={1} h={landing - (n + 1) * 0.4} />
      ))}
    </>
  )
}

function Drawing({ viewBox, className, children }: { viewBox: string; className?: string; children: ReactNode }) {
  return (
    <svg aria-hidden viewBox={viewBox} className={cn("block fill-ls-surface stroke-ls-ink", className)} strokeWidth={1} strokeLinejoin="round">
      {children}
    </svg>
  )
}

/** One small sketch per step of a program's flow, all on the same 96 x 60 sheet. */
const WINDOW = <path d="M8 6H88V54H8ZM8 15H88M13 10.5H14M18 10.5H19M23 10.5H24" />

const STEP_SKETCHES = {
  frontend: (
    <>
      {WINDOW}
      <path d="M14 21H34V48H14ZM40 21H82V33H40ZM40 39H58V48H40ZM64 39H82V48H64Z" />
    </>
  ),
  api: (
    <>
      <path d="M26 6H70V20H26ZM26 23H70V37H26ZM26 40H70V54H26ZM33 13H48M33 30H48M33 47H48M6 13H26M70 30H90M6 47H26" />
      <path d="M85 26L90 30L85 34M21 9L26 13L21 17M21 43L26 47L21 51" fill="none" />
    </>
  ),
  ai: (
    <>
      <path d="M34 6H88V22H34ZM42 14H72M8 28H70V54H8ZM16 36H60M16 42H54M16 48H36" />
      <path d="M80 34L82 41L89 43L82 45L80 52L78 45L71 43L78 41Z" />
    </>
  ),
  deployed: (
    <>
      {WINDOW}
      <circle cx={48} cy={34.5} r={12} />
      <path d="M42 35L46.5 39.5L54.5 30.5" fill="none" />
    </>
  ),
  raw: (
    <>
      <path d="M10 8H52V20H10ZM30 24H86V36H30ZM14 40H64V52H14ZM24 8V20M38 8V20M48 24V36M68 24V36M30 40V52M46 40V52" />
      <path d="M62 14H70M76 11H80M8 30H20M74 46H82" fill="none" />
    </>
  ),
  query: (
    <>
      {WINDOW}
      <path d="M15 22L20 26L15 30M25 30H42M25 38H66M25 46H54" fill="none" />
    </>
  ),
  dashboard: (
    <>
      {WINDOW}
      <path d="M16 48V38H22V48M27 48V31H33V48M38 48V25H44V48M14 48H46M54 21H82V33H54ZM54 39H82V48H54Z" />
      <path d="M57 30L64 26L71 28L79 23" fill="none" />
    </>
  ),
  insight: (
    <>
      <path d="M10 6V54H88" fill="none" />
      <path d="M14 46L28 40L42 43L56 27L72 17" fill="none" />
      <circle cx={72} cy={17} r={8} />
      <circle cx={72} cy={17} r={2.5} className="fill-ls-ink" />
      <path d="M72 25V54" strokeDasharray="2 3" fill="none" />
    </>
  ),
}

/** Arrow in the gap after a drawing; its parent is the positioned box around that drawing. */
export function FlowArrow({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 10" fill="none" className={cn("absolute stroke-ls-ink", className)}>
      <path d="M0 5H23M18.5 1L23 5L18.5 9" />
    </svg>
  )
}

export type FlowStep = { sketch: keyof typeof STEP_SKETCHES; label: string; detail: string }

/** What a program takes you through, start to finish. Reads down on phones and across from sm up. */
export function FlowDiagram({ steps, label }: { steps: FlowStep[]; label: string }) {
  return (
    <ol aria-label={label} className="m-0 grid list-none gap-9 p-0 sm:grid-cols-4 sm:gap-10">
      {steps.map((step, i) => (
        <li key={step.label} className="flex items-center gap-5 sm:flex-col sm:items-stretch sm:gap-3">
          <div className="relative w-[112px] flex-none sm:w-full">
            <Drawing viewBox="5 4 86 52" className="w-full">
              {STEP_SKETCHES[step.sketch]}
            </Drawing>
            {i < steps.length - 1 && (
              <FlowArrow className="-bottom-[23px] left-11 w-6 rotate-90 sm:-right-8 sm:bottom-auto sm:left-auto sm:top-[calc(50%-5px)] sm:rotate-0" />
            )}
          </div>
          <span className="flex flex-col">
            <span className="text-base font-medium leading-snug text-ls-ink">{step.label}</span>
            <span className="text-sm leading-snug text-ls-slate">{step.detail}</span>
          </span>
        </li>
      ))}
    </ol>
  )
}

/** Plan views of the three hero floors, for the Learn path. */
export function AcademyPlan({ className }: { className?: string }) {
  return (
    <Drawing viewBox="0 0 160 100" className={className}>
      <rect x={0.5} y={0.5} width={159} height={99} />
      <rect x={40} y={10} width={80} height={4} className="fill-ls-ink" />
      {[30, 46, 62, 78].map((y) => [18, 52, 86, 120].map((x) => <rect key={`${x}-${y}`} x={x} y={y} width={22} height={9} />))}
    </Drawing>
  )
}

export function ArenaPlan({ className }: { className?: string }) {
  return (
    <Drawing viewBox="0 0 160 100" className={className}>
      <rect x={0.5} y={0.5} width={159} height={99} />
      {[44, 36, 28, 20].map((r) => (
        <circle key={r} cx={80} cy={50} r={r} />
      ))}
      <path d="M80 6V30M80 70V94M36 50H60M100 50H124" />
      <circle cx={80} cy={50} r={10} className="fill-ls-ink" />
    </Drawing>
  )
}

export function CareersPlan({ className }: { className?: string }) {
  return (
    <Drawing viewBox="0 0 160 100" className={className}>
      <rect x={0.5} y={0.5} width={159} height={99} />
      <path d="M12 32H124V68H12ZM26 32V68M40 32V68M54 32V68M68 32V68M82 32V68M96 32V68M110 32V68" />
      <path d="M18 50H142M135 44L142 50L135 56" fill="none" />
      <path d="M148 24V36M148 64V76" strokeWidth={4} />
      <path d="M148 36A28 28 0 0 0 124 24" fill="none" strokeDasharray="3 3" />
    </Drawing>
  )
}
