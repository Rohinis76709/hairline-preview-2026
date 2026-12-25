import type { ReactNode } from "react"
import { PageHero } from "@/components/site/ui"

export type LegalSection = {
  id: string
  title: string
  content: ReactNode
}

type LegalDocumentProps = {
  title: string
  /** ISO date (YYYY-MM-DD) of the last change to the legal text. */
  updated: string
  sections: LegalSection[]
}

/** Class for links inside legal copy. */
export const legalLinkClass =
  "text-ls-ink underline decoration-ls-rule underline-offset-4 transition-colors hover:text-ls-ink hover:decoration-ls-ink"

/** Class for bulleted lists inside legal copy. */
export const legalListClass = "list-disc space-y-2 pl-5 marker:text-ls-ink"

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${iso}T00:00:00Z`),
  )
}

/**
 * Long-form legal page in the redesign: the standard inner-page hero, then numbered sections
 * beside a sticky contents list.
 */
export function LegalDocument({ title, updated, sections }: LegalDocumentProps) {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: title }]}
        eyebrow="Legal"
        title={title}
        lead={
          <>
            Last updated <time dateTime={updated}>{formatDate(updated)}</time>.
          </>
        }
      />

      <div className="ls-frame grid border-b border-ls-line lg:ls-grid lg:grid-cols-3">
        <nav aria-label="On this page" className="ls-cell hidden lg:block">
          <div className="sticky top-28">
            <p className="m-0 mb-3 text-sm font-medium text-ls-ink">On this page</p>
            <ol className="m-0 list-none border-t border-ls-line p-0">
              {sections.map((section, i) => (
                <li key={section.id} className="border-b border-ls-line">
                  <a
                    href={`#${section.id}`}
                    className="flex min-h-11 items-center gap-3 py-2 text-[15px] text-ls-slate no-underline transition-colors hover:text-ls-ink"
                  >
                    <span className="w-5 shrink-0 tabular-nums text-ls-slate">{i + 1}.</span>
                    {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </nav>

        <article className="ls-cell flex min-w-0 flex-col lg:col-span-2 [&>section]:max-w-[68ch]">
          {sections.map((section, i) => (
            <section
              key={section.id}
              id={section.id}
              aria-labelledby={`${section.id}-title`}
              className="scroll-mt-24 border-t border-ls-line py-10 first:border-t-0 first:pt-0"
            >
              <h2
                id={`${section.id}-title`}
                className="m-0 flex items-baseline gap-3 text-[clamp(24px,2.4vw,30px)] font-normal leading-tight tracking-[-0.02em] text-ls-ink"
              >
                <span className="text-sm tabular-nums text-ls-ink">{i + 1}.</span>
                {section.title}
              </h2>
              <div className="mt-4 space-y-4 text-base leading-7 [&_strong]:font-medium [&_strong]:text-ls-ink">
                {section.content}
              </div>
            </section>
          ))}
        </article>
      </div>
    </>
  )
}
