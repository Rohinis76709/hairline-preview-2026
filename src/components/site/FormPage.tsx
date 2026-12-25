import type { ReactNode } from "react"
import { Breadcrumb, Eyebrow, type Crumb } from "@/components/site/ui"

type FormPageProps = {
  crumbs: Crumb[]
  eyebrow: string
  title: ReactNode
  lead: ReactNode
  /** Extra content under the lead, such as contact details. */
  aside?: ReactNode
  /** The form column. */
  children: ReactNode
}

/**
 * Two-cell page for a form: heading and details on the left, the form on the right. Used by contact,
 * sign-in, create account, the application page and the 404.
 */
export function FormPage({ crumbs, eyebrow, title, lead, aside, children }: FormPageProps) {
  return (
    <section>
      <div className="ls-frame grid lg:ls-grid lg:grid-cols-[5fr_7fr]">
        <div className="ls-cell flex flex-col gap-5">
          <Breadcrumb crumbs={crumbs} />
          {eyebrow !== crumbs.at(-1)?.label && <Eyebrow className="lg:-mb-10 lg:mt-10">{eyebrow}</Eyebrow>}
          <h1 className="m-0 lg:mt-12 text-[clamp(38px,4.8vw,72px)] font-normal leading-[1] tracking-[-0.05em] text-ls-ink">{title}</h1>
          <p className="m-0 max-w-[40ch] text-lg">{lead}</p>
          {aside}
        </div>
        <div className="ls-cell flex min-w-0 flex-col border-ls-line max-lg:border-t lg:pb-24">{children}</div>
      </div>
    </section>
  )
}
