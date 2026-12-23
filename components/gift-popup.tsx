"use client"

import type React from "react"
import { useEffect, useRef, useState } from "react"
import { usePathname } from "next/navigation"
import { ExternalLink } from "lucide-react"

const GIFT_URL = "/gift/gracelife-printable-card-set.pdf"
const GIFT_FILENAME = "GraceLife Printable Card Set.pdf"
const SEEN_KEY = "gracelife-gift-seen"
/** Wait after a page loads before the envelope appears. */
const APPEAR_AFTER_MS = 3000
/** Lets the flap open and the cards rise before the browser's download UI appears. */
const DOWNLOAD_AFTER_MS = 2000

// Someone looking for counseling shouldn't be interrupted by a giveaway.
const QUIET_PATHS = ["/biblical-counseling"]

/** Covers this visit when the browser blocks storage. */
let seenThisVisit = false

/** Stored twice: localStorage works instantly, the server's cookie outlasts it in Safari. */
function markSeen() {
  seenThisVisit = true
  try {
    localStorage.setItem(SEEN_KEY, "1")
  } catch {
    // Storage is blocked; the cookie and seenThisVisit still apply.
  }
  fetch("/api/gift/seen", { method: "POST", keepalive: true }).catch(() => {})
}

function wasSeen() {
  if (seenThisVisit || document.cookie.includes(`${SEEN_KEY}=`)) return true
  try {
    return localStorage.getItem(SEEN_KEY) !== null
  } catch {
    return false
  }
}

/**
 * A sealed envelope over a darkened page. Giving an email opens it and downloads the
 * cards. Shows once per browser. To preview in development: ?gift shows it again
 * with the normal wait, ?gift=now skips the wait.
 */
export function GiftPopup() {
  const pathname = usePathname()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const envelopeRef = useRef<HTMLDivElement>(null)
  const openLinkRef = useRef<HTMLAnchorElement>(null)
  const [status, setStatus] = useState<"sealed" | "sending" | "open">("sealed")
  const [error, setError] = useState("")

  useEffect(() => {
    const preview =
      process.env.NODE_ENV === "development"
        ? new URLSearchParams(window.location.search).get("gift")
        : null
    const quiet = QUIET_PATHS.some((path) => pathname.startsWith(path))
    if (preview === null && (quiet || wasSeen())) return

    const timer = setTimeout(
      () => {
        const dialog = dialogRef.current
        if (!dialog || dialog.open) return
        // Check again: it may have appeared in another tab during the wait.
        if (preview === null && wasSeen()) return
        // Counts as seen once shown, even if they refresh or leave without closing it.
        markSeen()
        // Focus the dialog, not the email field, so phones don't pop up a keyboard.
        dialog.setAttribute("autofocus", "")
        dialog.showModal()
        dialog.focus({ preventScroll: true })
      },
      preview === "now" ? 300 : APPEAR_AFTER_MS,
    )
    return () => clearTimeout(timer)
  }, [pathname])

  useEffect(() => {
    if (status !== "open") return
    openLinkRef.current?.focus({ preventScroll: true })
    const timer = setTimeout(() => {
      if (!dialogRef.current?.open) return
      const link = document.createElement("a")
      link.href = GIFT_URL
      link.download = GIFT_FILENAME
      link.click()
    }, DOWNLOAD_AFTER_MS)
    return () => clearTimeout(timer)
  }, [status])

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const email = new FormData(event.currentTarget).get("email")
    setError("")
    setStatus("sending")
    try {
      const response = await fetch("/api/gift", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      })
      if (!response.ok) {
        const body = await response.json().catch(() => null)
        setError(body?.error ?? "Something went wrong. Please try again.")
        setStatus("sealed")
        return
      }
      // Open from wherever the flap is mid-peek, so it never snaps shut first.
      const envelope = envelopeRef.current
      if (envelope) {
        const angle = getComputedStyle(envelope).getPropertyValue("--flap")
        envelope.style.setProperty("--flap-from", angle || "0deg")
      }
      setStatus("open")
    } catch {
      setError("We couldn't connect. Please try again.")
      setStatus("sealed")
    }
  }

  const close = () => dialogRef.current?.close()
  const isOpen = status === "open"

  return (
    <dialog
      ref={dialogRef}
      tabIndex={-1}
      aria-labelledby="gift-title"
      className="gift-dialog text-[#F5F3EE]"
    >
      <div
        className="flex flex-col items-center justify-center px-6 pb-4 pt-6 sm:[@media(min-height:50rem)]:py-14"
        onClick={(event) => {
          if (event.target === event.currentTarget) close()
        }}
      >
        <div ref={envelopeRef} className="gift-envelope" data-open={isOpen} aria-hidden="true">
          <div className="gift-back" />
          <div className="gift-glow" />
          <div className="gift-card gift-card-left" />
          <div className="gift-card gift-card-right" />
          <div className="gift-card gift-card-front">
            <span>When I am anxious.</span>
            <small>What does God’s Word say?</small>
          </div>
          <div className="gift-pocket-sides" />
          <div className="gift-pocket" />
          <div className="gift-flap gift-flap-lining" />
          <div className="gift-flap gift-flap-paper">
            <div />
          </div>
          <div className="gift-flap gift-flap-seal">
            <span>
              <i />
            </span>
          </div>
        </div>

        <div className="mt-6 w-full max-w-sm text-center [@media(min-height:50rem)]:mt-10" aria-live="polite">
          <h2 id="gift-title" className="text-4xl md:text-5xl">
            {isOpen ? "It\u2019s yours" : "A gift for you"}
          </h2>
          <p className="mt-3 leading-relaxed text-[#F5F3EE]/85">
            {isOpen
              ? "Your cards are downloading. Print them on both sides, then cut along the dashed lines."
              : "Printable cards on what God\u2019s Word says about anxiety, change, church and counseling. Enter your email to open it."}
          </p>

          {isOpen ? (
            <a
              ref={openLinkRef}
              href={GIFT_URL}
              target="_blank"
              rel="noopener"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#F5F3EE] px-8 py-3.5 font-medium text-[#2C4061] transition-colors hover:bg-white"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              Open the cards
            </a>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 text-left">
              <label htmlFor="gift-email" className="mb-2 block text-sm font-medium">
                Email address
              </label>
              <input
                id="gift-email"
                name="email"
                type="email"
                required
                maxLength={254}
                autoComplete="email"
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? "gift-error gift-newsletter" : "gift-newsletter"}
                className="w-full rounded-full border border-transparent bg-[#F5F3EE] px-6 py-3.5 text-base text-[#2C4061] outline-none focus-visible:ring-4 focus-visible:ring-[#629E82]"
              />
              {error && (
                <p id="gift-error" role="alert" className="mt-2 px-2 text-sm text-[#FFC9BD]">
                  {error}
                </p>
              )}
              <button
                type="submit"
                disabled={status === "sending"}
                className="mt-3 w-full rounded-full bg-[#3F7660] px-8 py-3.5 font-medium text-white transition-colors hover:bg-[#4a886f] disabled:opacity-70"
              >
                {status === "sending" ? "Opening\u2026" : "Open my gift"}
              </button>
              <p id="gift-newsletter" className="mt-3 text-center text-sm text-[#F5F3EE]/85">
                You’ll also get our newsletter. Unsubscribe anytime.
              </p>
            </form>
          )}
          <button
            type="button"
            onClick={close}
            className="mx-auto mt-3 block px-4 py-2 text-sm text-[#F5F3EE]/75 underline-offset-4 hover:text-[#F5F3EE] hover:underline"
          >
            {isOpen ? "Close" : "No thanks"}
          </button>
        </div>
      </div>
    </dialog>
  )
}
