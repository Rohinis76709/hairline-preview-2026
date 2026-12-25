"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useCallback, useEffect, useId, useRef, useState } from "react"
import { signOut, useSession } from "next-auth/react"
import { MENUS, type Menu } from "@/data/site-nav"
import { Arrow, buttonClass, SmartLink } from "@/components/site/ui"
import { CONTACT, isExternal } from "@/lib/site"
import { cn } from "@/lib/utils"

// Below this width the menus collapse into one full-screen sheet. Keep in sync with the lg: classes.
const DESKTOP_QUERY = "(min-width: 64rem)"

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'

// Non-content siblings left alone when the open sheet makes the rest of the page inert.
// The route announcer must stay live so the page change after a menu link is still announced.
const SKIP_INERT = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "TEMPLATE", "LINK", "META", "NEXT-ROUTE-ANNOUNCER"])

const matches = (pathname: string, route: string) => pathname === route || pathname.startsWith(`${route}/`)
const isCurrent = (menu: Menu, pathname: string) => menu.sections.some((route) => matches(pathname, route))

/**
 * Rendered first in <body> by the root layout. Pages own their <main>, so the link
 * targets #main when a page sets it and otherwise moves focus to the first <main>.
 */
export function SkipLink() {
  return (
    <a
      href="#main"
      onClick={(event) => {
        const target = document.getElementById("main") ?? document.querySelector("main")
        if (!target) return
        event.preventDefault()
        if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1")
        target.focus()
      }}
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[60] focus:inline-flex focus:h-11 focus:items-center focus: focus:bg-ls-ink focus:px-5 focus:text-sm focus:font-medium focus:text-ls-paper"
    >
      Skip to content
    </a>
  )
}

function Chevron({ open, className }: { open: boolean; className?: string }) {
  return (
    <svg
      aria-hidden
      width="12"
      height="12"
      viewBox="0 0 12 12"
      className={cn("flex-none transition-transform duration-150", open && "rotate-180", className)}
    >
      <path d="M3 4.5 6 7.5 9 4.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="LumoraSpace home"
      className="inline-flex min-h-11 shrink-0 items-center gap-3 no-underline"
    >
      <Image src="/logo-mark.png" alt="" width={156} height={123} loading="eager" className="h-7 w-auto lg:h-8" />
      <Image src="/logo-wordmark.png" alt="" width={998} height={87} loading="eager" className="h-3 w-auto lg:h-3.5" />
    </Link>
  )
}

/** Rule along the bottom of the cell for the section the visitor is in. */
function CurrentMark() {
  return <span aria-hidden className="absolute inset-x-0 bottom-0 h-0.5 bg-ls-ink" />
}

function MenuLinkItem({ link, onNavigate }: { link: Menu["columns"][number]["links"][number]; onNavigate: () => void }) {
  return (
    <SmartLink
      href={link.href}
      onClick={onNavigate}
      className="group flex flex-col gap-0.5 border-t border-ls-line py-3.5 no-underline"
    >
      <span className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
        <span className="text-base font-medium text-ls-ink underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-ls-ink">{link.title}</span>
        {link.tag && <span className="text-[13px] text-ls-slate">{link.tag}</span>}
        {isExternal(link.href) && <Arrow external className="size-3.5 self-center text-ls-slate group-hover:text-ls-ink" />}
      </span>
      <span className="text-sm text-ls-slate">{link.description}</span>
    </SmartLink>
  )
}

function MenuPanel({ menu, id, onNavigate }: { menu: Menu; id: string; onNavigate: () => void }) {
  return (
    <div
      id={id}
      className="absolute inset-x-0 top-full border-b border-ls-line bg-ls-surface"
    >
      <div
        className="ls-frame ls-rise grid divide-x divide-ls-line [animation-duration:0.35s]"
        style={{ gridTemplateColumns: `repeat(${menu.columns.length}, minmax(0, 1fr)) 320px` }}
      >
        {menu.columns.map((column) => (
          <div key={column.heading} className="ls-cell flex flex-col">
            <span className="pb-4 text-[15px] text-ls-slate">{column.heading}</span>
            {column.links.map((link) => (
              <MenuLinkItem key={link.title} link={link} onNavigate={onNavigate} />
            ))}
          </div>
        ))}
        <div className="ls-cell flex flex-col gap-2.5">
          <span className="text-lg font-medium text-ls-ink">{menu.promo.heading}</span>
          <p className="m-0 mb-2 text-[15px] text-ls-slate">{menu.promo.body}</p>
          <SmartLink href={menu.promo.href} onClick={onNavigate} className={buttonClass("outline", "sm", "mt-auto self-start")}>
            {menu.promo.cta}
          </SmartLink>
        </div>
      </div>
    </div>
  )
}

export function Navbar() {
  const pathname = usePathname()
  const { data: session } = useSession()
  const user = session?.user

  // Desktop mega menu: which panel is open, remembered with the route it was opened on so navigation closes it.
  const [menuState, setMenuState] = useState<{ id: Menu["id"]; on: string } | null>(null)
  const openMenu = menuState && menuState.on === pathname ? menuState.id : null

  // Mobile sheet, same idea; plus which accordion group is expanded inside it.
  const [sheetOn, setSheetOn] = useState<string | null>(null)
  const sheetOpen = sheetOn !== null && sheetOn === pathname
  const [expanded, setExpanded] = useState<Menu["id"] | null>(null)

  const uid = useId()
  const navRef = useRef<HTMLDivElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const sheetRef = useRef<HTMLDivElement>(null)

  const closeMenu = useCallback(() => setMenuState(null), [])
  const closeSheet = useCallback(() => setSheetOn(null), [])

  // Desktop panel: Esc closes and returns focus to its trigger; a click outside the header closes.
  useEffect(() => {
    if (!openMenu) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return
      closeMenu()
      navRef.current?.querySelector<HTMLElement>(`[data-menu="${openMenu}"]`)?.focus()
    }
    const onPointerDown = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) closeMenu()
    }
    document.addEventListener("keydown", onKeyDown)
    document.addEventListener("pointerdown", onPointerDown)
    return () => {
      document.removeEventListener("keydown", onKeyDown)
      document.removeEventListener("pointerdown", onPointerDown)
    }
  }, [openMenu, closeMenu])

  // Mobile sheet: Escape closes, Tab stays inside the toggle + sheet, page scroll is locked,
  // and everything behind the sheet leaves the accessibility tree.
  useEffect(() => {
    if (!sheetOpen) return

    const root = document.documentElement
    const previousOverflow = root.style.overflow
    root.style.overflow = "hidden"

    // The Close toggle lives in the header, so the sheet cannot be aria-modal (VoiceOver would
    // hide the toggle). Instead make every other branch of the page inert while the sheet is open.
    const header = toggleRef.current?.closest("header") ?? null
    const madeInert: HTMLElement[] = []
    for (let node: HTMLElement | null = sheetRef.current; node && node !== document.body; node = node.parentElement) {
      const parent: HTMLElement | null = node.parentElement
      if (!parent) break
      for (const sibling of Array.from(parent.children)) {
        if (!(sibling instanceof HTMLElement) || sibling === node || sibling === header || sibling.inert) continue
        if (SKIP_INERT.has(sibling.tagName) || (header && sibling.contains(header))) continue
        sibling.inert = true
        madeInert.push(sibling)
      }
    }

    sheetRef.current?.querySelector<HTMLElement>(FOCUSABLE)?.focus({ preventScroll: true })

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault()
        closeSheet()
        toggleRef.current?.focus()
        return
      }
      if (event.key !== "Tab" || !sheetRef.current || !toggleRef.current) return
      const items = [toggleRef.current, ...sheetRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)]
      const first = items[0]
      const last = items[items.length - 1]
      const current = document.activeElement as HTMLElement | null
      if (event.shiftKey && (current === first || !items.includes(current as HTMLElement))) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && (current === last || !items.includes(current as HTMLElement))) {
        event.preventDefault()
        first.focus()
      }
    }

    const desktop = window.matchMedia(DESKTOP_QUERY)
    const onDesktop = (event: MediaQueryListEvent) => event.matches && closeSheet()

    document.addEventListener("keydown", onKeyDown)
    desktop.addEventListener("change", onDesktop)
    return () => {
      root.style.overflow = previousOverflow
      for (const element of madeInert) element.inert = false
      document.removeEventListener("keydown", onKeyDown)
      desktop.removeEventListener("change", onDesktop)
    }
  }, [sheetOpen, closeSheet])

  const aboutCurrent = matches(pathname, "/our-story")
  const desktopItem =
    "relative inline-flex items-center gap-1.5 border-0 border-l border-ls-line px-5 text-[15px] no-underline transition-colors hover:bg-ls-wash -outline-offset-2"

  return (
    <>
      <header
        className="sticky top-0 z-50 border-b border-ls-line bg-ls-paper"
      >
        <div ref={navRef}>
          <div className="ls-container flex min-h-[60px] items-center justify-between gap-8 lg:min-h-[72px] lg:items-stretch lg:pr-0">
            <Brand onClick={closeSheet} />

            <nav aria-label="Main" className="hidden items-stretch lg:flex">
              {MENUS.map((menu) => {
                const open = openMenu === menu.id
                const current = isCurrent(menu, pathname)
                return (
                  <button
                    key={menu.id}
                    type="button"
                    data-menu={menu.id}
                    aria-expanded={open}
                    aria-controls={`${uid}-${menu.id}`}
                    onClick={() => setMenuState(open ? null : { id: menu.id, on: pathname })}
                    className={cn(
                      desktopItem,
                      "cursor-pointer font-[inherit]",
                      open ? "bg-ls-wash text-ls-ink" : current ? "bg-transparent text-ls-ink" : "bg-transparent text-ls-slate hover:text-ls-ink",
                    )}
                  >
                    {menu.label}
                    <Chevron open={open} />
                    {current && !open && <CurrentMark />}
                  </button>
                )
              })}
              <Link
                href="/our-story"
                aria-current={aboutCurrent ? "page" : undefined}
                className={cn(desktopItem, aboutCurrent ? "text-ls-ink" : "text-ls-slate hover:text-ls-ink")}
              >
                About
                {aboutCurrent && <CurrentMark />}
              </Link>

              {user && (
                <span className="flex items-stretch">
                  {user.image && (
                    <Image src={user.image} alt="" width={28} height={28} className="mx-3 h-7 w-7 self-center rounded-full border border-ls-line" />
                  )}
                  <span className="sr-only">Signed in as {user.name}</span>
                  <button
                    type="button"
                    onClick={() => signOut({ callbackUrl: "/" })}
                    className={cn(desktopItem, "cursor-pointer bg-transparent font-[inherit] text-ls-slate hover:text-ls-ink")}
                  >
                    Log out
                  </button>
                </span>
              )}

              <Link href="/contact" className={buttonClass("ink", "sm", "min-h-0 px-7 outline-offset-[-5px] focus-visible:outline-ls-paper")}>
                Contact
              </Link>
            </nav>

            <button
              ref={toggleRef}
              type="button"
              onClick={() => {
                setExpanded(null)
                setSheetOn(sheetOpen ? null : pathname)
              }}
              aria-expanded={sheetOpen}
              aria-controls={`${uid}-sheet`}
              aria-label={sheetOpen ? "Close menu" : "Open menu"}
              className={cn(
                "-mr-2.5 flex h-11 w-11 cursor-pointer items-center justify-center border-none text-ls-ink lg:hidden",
                sheetOpen ? "bg-ls-wash" : "bg-transparent",
              )}
            >
              <span aria-hidden className="relative block h-3 w-5">
                <span className={cn("absolute left-0 top-0 h-px w-5 bg-current transition-transform duration-300", sheetOpen && "translate-y-1.5 rotate-45")} />
                <span className={cn("absolute bottom-0 left-0 h-px w-5 bg-current transition-transform duration-300", sheetOpen && "-translate-y-1.5 -rotate-45")} />
              </span>
            </button>
          </div>

          {/* Desktop mega panels. Only the open one is rendered. */}
          <div className="hidden lg:block">
            {MENUS.map((menu) =>
              openMenu === menu.id ? (
                <MenuPanel key={menu.id} menu={menu} id={`${uid}-${menu.id}`} onNavigate={closeMenu} />
              ) : null,
            )}
          </div>
        </div>
      </header>

      {/* Mobile sheet: one accordion per menu, then the main actions. */}
      <div
        id={`${uid}-sheet`}
        ref={sheetRef}
        inert={!sheetOpen}
        className={cn(
          "fixed inset-x-0 bottom-0 top-[60px] z-40 overflow-y-auto overscroll-contain bg-ls-paper duration-200 lg:hidden",
          sheetOpen ? "visible opacity-100 transition-opacity" : "invisible opacity-0 transition-[opacity,visibility]",
        )}
      >
        <div className="ls-container flex flex-col pb-6 pt-2">
          <nav aria-label="Menu">
            <ul className="m-0 list-none p-0">
              {MENUS.map((menu) => {
                const open = expanded === menu.id
                return (
                  <li key={menu.id} className="border-b border-ls-line">
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-controls={`${uid}-m-${menu.id}`}
                      onClick={() => setExpanded(open ? null : menu.id)}
                      className="flex min-h-[68px] w-full cursor-pointer items-center justify-between border-none bg-transparent p-0 font-[inherit] text-[26px] font-medium tracking-[-0.02em] text-ls-ink"
                    >
                      {menu.label}
                      <Chevron open={open} className="h-3.5 w-3.5 text-ls-slate" />
                    </button>
                    {open && (
                      <div id={`${uid}-m-${menu.id}`} className="flex flex-col gap-5 pb-5">
                        {menu.columns.map((column) => (
                          <div key={column.heading} className="flex flex-col gap-1">
                            <span className="pb-1 text-sm text-ls-slate">{column.heading}</span>
                            {column.links.map((link) => (
                              <MenuLinkItem key={link.title} link={link} onNavigate={closeSheet} />
                            ))}
                          </div>
                        ))}
                      </div>
                    )}
                  </li>
                )
              })}
              <li className="border-b border-ls-line">
                <Link
                  href="/our-story"
                  onClick={closeSheet}
                  aria-current={aboutCurrent ? "page" : undefined}
                  className="flex min-h-[68px] items-center text-[26px] font-medium tracking-[-0.02em] text-ls-ink no-underline"
                >
                  About
                </Link>
              </li>
            </ul>
          </nav>

          <Link href="/cohorts" onClick={closeSheet} className={buttonClass("accent", "lg", "mt-6 w-full")}>
            Explore programs
          </Link>
          <Link href="/contact" onClick={closeSheet} className={buttonClass("outline", "lg", "mt-3 w-full")}>
            Contact
          </Link>

          {user && (
            <div className="mt-3 flex items-center justify-between gap-4 border border-ls-line p-2 pl-3">
              <span className="flex min-w-0 items-center gap-3">
                {user.image && (
                  <Image src={user.image} alt="" width={32} height={32} className="h-8 w-8 shrink-0 rounded-full border border-ls-line" />
                )}
                <span className="truncate text-[15px] font-medium text-ls-ink">{user.name}</span>
              </span>
              <button
                type="button"
                onClick={() => {
                  closeSheet()
                  signOut({ callbackUrl: "/" })
                }}
                className={buttonClass("outline", "sm", "shrink-0 bg-transparent font-[inherit]")}
              >
                Log out
              </button>
            </div>
          )}

          <a
            href={`mailto:${CONTACT.hello}`}
            className="mt-5 self-center text-sm text-ls-slate no-underline hover:text-ls-ink"
          >
            {CONTACT.hello}
          </a>
        </div>
      </div>
    </>
  )
}
