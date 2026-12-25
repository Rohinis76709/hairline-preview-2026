import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"
import { FormPage } from "@/components/site/FormPage"
import { ButtonLink, SmartLink } from "@/components/site/ui"
import { pageMetadata } from "@/lib/metadata"
import { CONTACT } from "@/lib/site"

// No path: a 404 has no canonical URL of its own.
export const metadata = pageMetadata({
  title: "Page not found",
  description: "This page does not exist on LumoraSpace.",
  noindex: true,
})

const DESTINATIONS = [
  { label: "Programs", note: "MERN Stack with GenAI and Data Analytics", href: "/cohorts" },
  { label: "For businesses", note: "Software, AI and hiring support", href: "/services" },
  { label: "For colleges", note: "Hackathons, programs and events on campus", href: "/colleges" },
  { label: "Our work", note: "LUMINIX’26 and the platforms we built", href: "/work" },
  { label: "Contact", note: CONTACT.hello, href: "/contact" },
]

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main id="main" className="bg-ls-paper">
        <FormPage
          crumbs={[{ label: "Home", href: "/" }, { label: "Not found" }]}
          eyebrow="Error 404"
          title="This page doesn’t exist."
          lead="The link may be out of date, or the page has moved. Pick up from one of these instead."
          aside={
            <ButtonLink href="/" className="mt-2 self-start">
              Back to home
            </ButtonLink>
          }
        >
          <nav aria-label="Popular pages">
            <ul className="m-0 list-none border-t border-ls-line p-0">
              {DESTINATIONS.map((item) => (
                <li key={item.href} className="border-b border-ls-line">
                  <SmartLink
                    href={item.href}
                    className="group flex min-h-14 items-center justify-between gap-6 py-3 no-underline"
                  >
                    <span className="min-w-0">
                      <span className="block text-lg font-medium text-ls-ink group-hover:text-ls-ink">{item.label}</span>
                      <span className="block break-words text-[15px]">{item.note}</span>
                    </span>
                    <svg
                      aria-hidden
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      className="flex-none text-ls-slate transition-transform duration-200 group-hover:translate-x-1 group-hover:text-ls-ink"
                    >
                      <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </SmartLink>
                </li>
              ))}
            </ul>
          </nav>
        </FormPage>
      </main>
      <Footer />
    </>
  )
}
