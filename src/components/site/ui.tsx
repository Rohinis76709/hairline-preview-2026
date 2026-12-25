import Link from "next/link"
import type { CSSProperties, ReactNode } from "react"
import { isExternal } from "@/lib/site"
import { cn } from "@/lib/utils"

/**
 * Building blocks of the drawing-sheet template: square cells ruled by 1px hairlines on paper,
 * a heading column beside the content, and one accent kept for the primary button.
 */

type ButtonVariant = "accent" | "outline" | "ink"
type ButtonSize = "lg" | "md" | "sm"

const BUTTON_BASE =
  "inline-flex items-center justify-center gap-2.5 font-medium no-underline transition-colors duration-200 cursor-pointer"

const BUTTON_VARIANT: Record<ButtonVariant, string> = {
  accent: "bg-ls-accent text-ls-paper hover:bg-ls-ink hover:text-ls-paper",
  outline: "border border-ls-ink text-ls-ink hover:bg-ls-ink hover:text-ls-paper",
  ink: "bg-ls-ink text-ls-paper hover:bg-ls-slate hover:text-ls-paper",
}

const BUTTON_SIZE: Record<ButtonSize, string> = {
  lg: "min-h-[52px] px-7 text-[17px]",
  md: "min-h-12 px-[22px] text-[17px]",
  sm: "min-h-10 px-4 text-[15px]",
}

/** Class list for a design button, for elements that are not links (e.g. the apply dialog trigger). */
export function buttonClass(variant: ButtonVariant = "accent", size: ButtonSize = "lg", className?: string) {
  return cn(BUTTON_BASE, BUTTON_VARIANT[variant], BUTTON_SIZE[size], className)
}

type LinkishProps = { href: string; children: ReactNode; className?: string; onClick?: () => void }

/** Next.js Link for routes, a plain anchor (new tab) for other sites and mailto. */
export function SmartLink({ href, children, className, onClick }: LinkishProps) {
  if (isExternal(href)) {
    const newTab = !href.startsWith("mailto:")
    return (
      <a
        href={href}
        className={className}
        onClick={onClick}
        {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    )
  }
  return (
    <Link href={href} className={className} onClick={onClick}>
      {children}
    </Link>
  )
}

export function ButtonLink({
  variant = "accent",
  size = "lg",
  ...props
}: LinkishProps & { variant?: ButtonVariant; size?: ButtonSize }) {
  return <SmartLink {...props} className={buttonClass(variant, size, props.className)} />
}

/** Slides right when the nearest `group` is hovered. External links point up and out. */
export function Arrow({ external = false, className }: { external?: boolean; className?: string }) {
  return (
    <svg
      aria-hidden
      width="16"
      height="16"
      viewBox="0 0 16 16"
      className={cn(
        "flex-none transition-transform duration-300",
        external ? "group-hover:-translate-y-0.5 group-hover:translate-x-0.5" : "group-hover:translate-x-1",
        className,
      )}
    >
      <path
        d={external ? "M5 11l6-6M6 5h5v5" : "M3 8h10M9 4l4 4-4 4"}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/** Underlined inline link, the design's secondary action ("Read the case study"). */
export function TextLink({ className, ...props }: LinkishProps) {
  return (
    <SmartLink
      {...props}
      className={cn(
        "inline-flex min-h-11 items-center self-start font-medium text-ls-ink underline underline-offset-4 decoration-ls-rule transition-colors hover:text-ls-ink hover:decoration-ls-ink",
        className,
      )}
    />
  )
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("m-0 text-[15px] text-ls-slate", className)}>{children}</p>
}

type SectionProps = {
  children: ReactNode
  /** Accessible name of the section when it has no visible heading of its own. */
  label?: string
  id?: string
  className?: string
}

export function Section({ children, label, id, className }: SectionProps) {
  return (
    <section id={id} aria-label={label} className={cn("relative scroll-mt-20 border-b border-ls-line", className)}>
      {children}
    </section>
  )
}

export function SectionTitle({ children, className, as: Tag = "h2" }: { children: ReactNode; className?: string; as?: "h2" | "h3" }) {
  return (
    <Tag
      className={cn(
        "m-0 text-[clamp(28px,2.7vw,42px)] font-normal leading-[1.08] tracking-[-0.035em] text-ls-ink",
        className,
      )}
    >
      {children}
    </Tag>
  )
}

/** The standard section: heading in a one-third cell, content in the two-thirds cell beside it. */
export function SplitSection({
  eyebrow,
  title,
  children,
  ...section
}: Omit<SectionProps, "label"> & { eyebrow: string; title: string }) {
  return (
    <Section label={title} {...section}>
      <div className="ls-frame grid lg:ls-grid lg:grid-cols-3">
        <div className="ls-cell pb-0 lg:pb-10">
          <div className="flex flex-col gap-2.5 lg:sticky lg:top-28">
            <Eyebrow>{eyebrow}</Eyebrow>
            <SectionTitle>{title}</SectionTitle>
          </div>
        </div>
        <div className="ls-cell min-w-0 lg:col-span-2 lg:pb-16">
          <div className="ls-reveal flex flex-col gap-6">{children}</div>
        </div>
      </div>
    </Section>
  )
}

/** Responsive auto-fit grid that never forces a column wider than the screen. */
function autoGrid(min: number): CSSProperties {
  return { gridTemplateColumns: `repeat(auto-fit, minmax(min(${min}px, 100%), 1fr))` }
}

export type RuleItem = { title: string; body: string }

/** Title + one line of detail, each row on a hairline. */
export function RuleList({ items, min = 280 }: { items: RuleItem[]; min?: number }) {
  return (
    <ul className="m-0 grid list-none gap-x-10 border-t border-ls-line p-0" style={autoGrid(min)}>
      {items.map((item) => (
        <li key={item.title} className="flex flex-col gap-1 border-b border-ls-line py-4">
          <span className="text-lg font-medium text-ls-ink">{item.title}</span>
          <span className="text-base">{item.body}</span>
        </li>
      ))}
    </ul>
  )
}

export type Row = { term: string; detail: ReactNode }

/** Term on the left (200px), detail beside it; stacks on narrow screens. */
export function DefinitionRows({ rows }: { rows: Row[] }) {
  return (
    <dl className="m-0 border-t border-ls-line">
      {rows.map((row) => (
        <div key={row.term} className="flex flex-wrap gap-x-5 gap-y-1 border-b border-ls-line py-3.5">
          <dt className="flex-[0_0_200px] text-ls-slate">{row.term}</dt>
          <dd className="m-0 flex-[1_1_260px] text-ls-ink">{row.detail}</dd>
        </div>
      ))}
    </dl>
  )
}

/** Key facts with the value right-aligned, as in the program hero and program cards. */
export function FactList({ rows, accent = false, className }: { rows: Row[]; accent?: boolean; className?: string }) {
  return (
    <dl
      className={cn(
        "m-0 text-base",
        accent
          ? "[&>div:last-child]:border-b-0"
          : "border-t border-ls-line",
        className,
      )}
    >
      {rows.map((row) => (
        <div key={row.term} className="flex justify-between gap-4 border-b border-ls-line py-3">
          <dt className="text-ls-slate">{row.term}</dt>
          <dd className="m-0 text-right text-ls-ink">{row.detail}</dd>
        </div>
      ))}
    </dl>
  )
}

/** Numbered steps, one per cell. The order is real, so the numbers stay. */
export function Steps({ steps }: { steps: RuleItem[] }) {
  return (
    <ol className="ls-grid m-0 list-none border border-ls-line p-0 *:bg-ls-surface sm:grid-cols-2 xl:grid-cols-4">
      {steps.map((step, i) => (
        <li key={step.title} className="flex flex-col gap-2 p-5 xl:pb-8">
          <span aria-hidden className="mb-4 text-[clamp(32px,3vw,44px)] leading-none tracking-[-0.04em] text-ls-ink xl:mb-8">
            {i + 1}
          </span>
          <strong className="text-lg font-medium text-ls-ink">{step.title}</strong>
          <span className="text-base">{step.body}</span>
        </li>
      ))}
    </ol>
  )
}

export function Chips({ label, items }: { label: string; items: string[] }) {
  return (
    <div className="flex flex-col gap-3">
      <span className="text-[15px] text-ls-slate">{label}</span>
      <ul className="m-0 flex list-none flex-wrap gap-2.5 p-0">
        {items.map((item) => (
          <li key={item} className="border border-ls-line px-3.5 py-2 text-[15px] text-ls-ink">
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

export type Stat = { value: string; label: string }

/** Big numbers, one per cell. "compact" sits inside a split section. */
export function StatList({ stats, compact = false }: { stats: Stat[]; compact?: boolean }) {
  return (
    <dl className={cn("ls-grid m-0 grid-cols-2 xl:grid-cols-4", compact && "border border-ls-line *:bg-ls-surface")}>
      {stats.map((stat) => (
        <div key={stat.label} className={cn("flex flex-col-reverse justify-end gap-2", compact ? "p-5" : "ls-cell")}>
          <dt className="text-base text-ls-slate">{stat.label}</dt>
          <dd
            className={cn(
              "m-0 font-normal leading-[0.9] tracking-[-0.055em] text-ls-ink tabular-nums",
              compact ? "text-[clamp(44px,4vw,60px)]" : "text-[clamp(56px,8vw,128px)]",
            )}
          >
            {stat.value}
          </dd>
        </div>
      ))}
    </dl>
  )
}

export function Faq({ items }: { items: { question: string; answer: string }[] }) {
  return (
    <div className="border-t border-ls-line">
      {items.map((item) => (
        <details key={item.question} className="group border-b border-ls-line">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 py-[18px] text-lg font-medium text-ls-ink [&::-webkit-details-marker]:hidden">
            {item.question}
            <svg
              aria-hidden
              width="14"
              height="14"
              viewBox="0 0 12 12"
              className="flex-none text-ls-slate transition-transform duration-200 group-open:rotate-180"
            >
              <path d="M3 4.5 6 7.5 9 4.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </summary>
          <p className="m-0 mb-5 max-w-[64ch]">{item.answer}</p>
        </details>
      ))}
    </div>
  )
}

export type Crumb = { label: string; href?: string }

type PageHeroProps = {
  crumbs: Crumb[]
  eyebrow: string
  title: string
  lead: ReactNode
  actions?: ReactNode
  /** Key facts beside the copy (program and student pages). */
  aside?: ReactNode
}

/** Inner-page hero: breadcrumb and heading in two thirds, key facts (or hatching) in the last third. */
export function PageHero({ crumbs, eyebrow, title, lead, actions, aside }: PageHeroProps) {
  return (
    <section className="border-b border-ls-line">
      <div className="ls-frame grid lg:ls-grid lg:grid-cols-3">
        <div className="ls-cell flex flex-col gap-12 lg:col-span-2 lg:gap-24">
          <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
            <Breadcrumb crumbs={crumbs} />
            {/* Skipped when it would only repeat the breadcrumb next to it. */}
            {eyebrow !== crumbs.at(-1)?.label && <Eyebrow>{eyebrow}</Eyebrow>}
          </div>
          <div className="ls-rise flex flex-col gap-6">
            <h1 className="m-0 max-w-[18ch] text-[clamp(38px,5.4vw,84px)] font-normal leading-[1] tracking-[-0.05em] text-ls-ink">
              {title}
            </h1>
            <p className="m-0 max-w-[56ch] text-lg text-ls-slate">{lead}</p>
            {actions && <div className="mt-2 flex flex-wrap gap-3">{actions}</div>}
          </div>
        </div>
        {aside ? (
          <div className="ls-cell flex flex-col justify-end border-ls-line max-lg:border-t">{aside}</div>
        ) : (
          <div aria-hidden className="ls-hatch hidden lg:block" />
        )}
      </div>
    </section>
  )
}

export function Breadcrumb({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="m-0 flex list-none flex-wrap gap-x-1.5 p-0 text-[15px] text-ls-slate">
        {crumbs.map((crumb, i) => (
          <li key={crumb.label} className="flex gap-1.5">
            {i > 0 && <span aria-hidden>/</span>}
            {crumb.href ? (
              <Link href={crumb.href} className="no-underline transition-colors hover:text-ls-ink">
                {crumb.label}
              </Link>
            ) : (
              <span aria-current="page">{crumb.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

/** Closing call to action, the last section of every page. */
export function ClosingCta({ title, body, action }: { title: string; body: ReactNode; action: ReactNode }) {
  return (
    <section>
      <div className="ls-frame grid lg:ls-grid lg:grid-cols-3">
        <div className="ls-cell flex flex-col gap-5 lg:col-span-2 lg:py-20">
          <h2 className="m-0 max-w-[18ch] text-[clamp(34px,4.6vw,72px)] font-normal leading-[1.02] tracking-[-0.045em] text-ls-ink">
            {title}
          </h2>
          <p className="m-0 max-w-[52ch] text-lg">{body}</p>
        </div>
        <div className="ls-hatch ls-cell flex flex-wrap items-end gap-3 border-ls-line max-lg:border-t">
          {action}
        </div>
      </div>
    </section>
  )
}
