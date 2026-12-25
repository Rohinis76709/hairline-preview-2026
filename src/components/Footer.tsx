import Image from "next/image"
import Link from "next/link"
import type { ReactNode } from "react"
import { FOOTER_COLUMNS } from "@/data/site-nav"
import { Arrow, ButtonLink, SmartLink } from "@/components/site/ui"
import { ADMISSIONS, COMPANY, CONTACT, SOCIAL } from "@/lib/site"

const iconProps = {
  "aria-hidden": true,
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const

const COMMUNITY: { label: string; detail: string; href: string; icon: ReactNode }[] = [
  {
    label: "WhatsApp",
    detail: "Community group",
    href: SOCIAL.whatsapp,
    icon: (
      <svg {...iconProps}>
        <path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z" />
        <path d="M9 9.5c.5 2 2.5 4 4.5 4.5l1.2-1.2 2 1-.4 1.7c-3.6.4-7.9-3.9-7.5-7.5L10.5 7l1 2z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    detail: "@lumora.spacee",
    href: SOCIAL.instagram,
    icon: (
      <svg {...iconProps}>
        <rect x="4" y="4" width="16" height="16" rx="4" />
        <circle cx="12" cy="12" r="3.5" />
        <circle cx="16.8" cy="7.2" r="0.6" />
      </svg>
    ),
  },
  {
    label: "Discord",
    detail: "Community server",
    href: SOCIAL.discord,
    icon: (
      <svg {...iconProps}>
        <path d="M8 7.5c2.6-.9 5.4-.9 8 0l1.5 9c-1.2.9-2.4 1.4-3.6 1.6l-.8-1.6M8 7.5 6.5 16.5c1.2.9 2.4 1.4 3.6 1.6l.8-1.6" />
        <circle cx="9.8" cy="12.5" r="0.9" />
        <circle cx="14.2" cy="12.5" r="0.9" />
      </svg>
    ),
  },
]

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-ls-line">
      <div className="ls-frame">
        <div className="grid lg:ls-grid lg:grid-cols-3">
          <div className="ls-cell flex flex-col items-start gap-5">
            <Link href="/" aria-label="LumoraSpace home" className="inline-flex min-h-11 items-center gap-3 no-underline">
              <Image src="/logo-mark.png" alt="" width={156} height={123} className="h-9 w-auto" />
              <Image src="/logo-wordmark.png" alt="" width={998} height={87} className="h-4 w-auto" />
            </Link>
            <p className="m-0 max-w-[24ch] text-[clamp(20px,1.7vw,24px)] leading-snug tracking-[-0.025em] text-ls-ink">
              Tech training for students. Software for businesses.
            </p>
            <a
              href={`mailto:${CONTACT.hello}`}
              className="inline-flex min-h-11 items-center text-ls-ink underline decoration-ls-rule underline-offset-4 transition-colors hover:decoration-ls-ink"
            >
              {CONTACT.hello}
            </a>
            <ButtonLink href="/cohorts" variant="outline" size="md" className="mt-auto whitespace-nowrap px-4 text-[15px]">
              {ADMISSIONS.action}
            </ButtonLink>
          </div>

          <div className="ls-grid grid-cols-2 border-ls-line max-lg:border-t lg:col-span-2 xl:grid-cols-4">
            {FOOTER_COLUMNS.map((column) => (
              <nav key={column.heading} aria-label={column.heading} className="ls-cell flex flex-col gap-3 lg:px-6">
                <span className="text-[15px] text-ls-slate">{column.heading}</span>
                <ul className="m-0 flex list-none flex-col gap-0.5 p-0">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <SmartLink
                        href={link.href}
                        className="inline-flex min-h-10 items-center leading-snug text-ls-ink underline decoration-transparent underline-offset-4 transition-colors hover:decoration-ls-ink"
                      >
                        {link.label}
                      </SmartLink>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <ul aria-label="Join the community" className="ls-grid m-0 list-none border-y border-ls-line p-0 md:grid-cols-3">
          {COMMUNITY.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-16 items-center gap-3.5 px-[clamp(18px,2.8vw,40px)] py-4 text-ls-ink no-underline -outline-offset-2 transition-colors hover:bg-ls-wash"
              >
                {item.icon}
                <span className="flex flex-1 flex-wrap items-baseline gap-x-2.5">
                  <span className="font-medium">{item.label}</span>
                  <span className="text-[15px] text-ls-slate">{item.detail}</span>
                </span>
                <Arrow external />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap justify-between gap-x-8 gap-y-2 px-[clamp(18px,2.8vw,40px)] py-6 text-sm text-ls-slate">
          <span>
            © {year} {COMPANY.legalName} · LLPIN {COMPANY.llpin} · {COMPANY.office}
          </span>
          <span className="flex gap-6">
            <Link href="/privacy" className="no-underline transition-colors hover:text-ls-ink">
              Privacy
            </Link>
            <Link href="/terms" className="no-underline transition-colors hover:text-ls-ink">
              Terms
            </Link>
          </span>
        </div>
      </div>
    </footer>
  )
}
