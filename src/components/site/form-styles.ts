/** Form styling shared by every form in the redesign: contact, sign-in, create account and applications. */

export const formLabel = "text-[15px] text-ls-ink"

export const formField =
  "block min-h-12 w-full border border-ls-rule bg-ls-surface px-3 text-base text-ls-ink placeholder:text-ls-slate transition-colors hover:border-ls-ink focus-visible:border-ls-ink focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ls-ink aria-[invalid=true]:border-red-400"

/** Native selects: room on the right for the chevron the form draws itself. */
export const formSelect = `${formField} appearance-none pr-11 [&_option]:bg-ls-surface [&_option]:text-ls-ink`

export const formHint = "text-sm text-ls-slate"

export const formError = "m-0 text-sm text-red-400"

export const formAlert =
  "m-0 border border-red-400/30 bg-red-400/[0.08] px-4 py-3 text-sm leading-relaxed text-red-400"

/** The rule over a form, as on the contact page. */
export const formFrame = "border-t border-ls-line pt-6"
