'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { RELEASE, MILESTONES, WISHLIST } from '@/data/release'
import CTAButton from '@/components/CTAButton'

const DAY_MS = 1000 * 60 * 60 * 24

function ms(iso: string): number {
  return new Date(iso + 'T00:00:00').getTime()
}

// An announced exact day is the target; before one exists, the start of the window is.
const DATE = RELEASE.date
const HEADLINE = RELEASE.dateLabel ?? RELEASE.label
const TARGET_ISO = DATE ?? RELEASE.windowStart
const N = MILESTONES.length

// Server render and first client render use a fixed reference day so they match;
// the real clock takes over after mount.
const REFERENCE_MS = ms(RELEASE.lastVerified)

function daysUntil(now: number): number {
  return Math.max(0, Math.ceil((ms(TARGET_ISO) - now) / DAY_MS))
}

/** Index of the last milestone reached, and how far along the gap to the next one (0–1). */
function progress(now: number): { reached: number; position: number } {
  let reached = -1
  MILESTONES.forEach((m, i) => {
    if (ms(m.date) <= now) reached = i
  })
  if (reached >= N - 1) return { reached: N - 1, position: 1 }
  if (reached < 0) return { reached, position: 0 }
  const from = ms(MILESTONES[reached].date)
  const to = ms(MILESTONES[reached + 1].date)
  const frac = Math.min(1, Math.max(0, (now - from) / (to - from)))
  return { reached, position: (reached + frac) / (N - 1) }
}

const linkBtn =
  'inline-flex items-center justify-center gap-2 rounded-lg border border-gold/50 px-4 py-2.5 text-sm font-semibold text-starwhite transition-colors hover:border-gold hover:bg-gold/10'

export default function ReleaseWindow() {
  const [now, setNow] = useState<number | null>(null)

  useEffect(() => {
    const tick = () => setNow(Date.now())
    tick()
    const id = setInterval(tick, 60_000)
    return () => clearInterval(id)
  }, [])

  const t = now ?? REFERENCE_MS
  const released = DATE !== null && t >= ms(DATE)
  const days = now === null ? null : daysUntil(now)
  const { reached, position } = progress(t)
  const digits = days === null ? ['–', '–', '–'] : String(days).split('')
  const weeks = days === null ? null : Math.floor(days / 7)
  const extraDays = days === null ? null : days % 7

  return (
    <section
      className="flex flex-col items-center px-0 pt-14 pb-16 text-center sm:px-4 sm:pt-20 sm:pb-24"
      aria-label="Squadron 42 release date tracker"
    >
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-gold">Squadron 42</p>
      <h1 className="heading-display mb-3 text-4xl leading-tight sm:text-6xl">I Held the Line</h1>
      <p className="mb-10 max-w-xl text-base text-muted sm:text-lg">{SITE_TAGLINE}</p>

      {/* The frame */}
      <div className="relative w-full max-w-5xl rounded-2xl border border-gold/40 bg-navyLight/85 p-5 text-left shadow-[0_0_80px_rgba(200,160,74,0.14)] backdrop-blur-sm sm:p-8 lg:p-10">
        {/* HUD corner brackets */}
        <span aria-hidden className="absolute -left-px -top-px h-6 w-6 rounded-tl-2xl border-l-2 border-t-2 border-gold" />
        <span aria-hidden className="absolute -right-px -top-px h-6 w-6 rounded-tr-2xl border-r-2 border-t-2 border-gold" />
        <span aria-hidden className="absolute -bottom-px -left-px h-6 w-6 rounded-bl-2xl border-b-2 border-l-2 border-gold" />
        <span aria-hidden className="absolute -bottom-px -right-px h-6 w-6 rounded-br-2xl border-b-2 border-r-2 border-gold" />

        {/* Date + countdown */}
        <div className="flex flex-col items-center gap-8 text-center lg:flex-row lg:items-center lg:justify-between lg:text-left">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-gold">
              {DATE ? 'Official release date' : 'Release window'}
            </p>
            <p className="heading-display text-4xl text-gold sm:text-6xl lg:text-7xl">{HEADLINE}</p>
            <p className="mt-3 text-sm text-muted">
              {DATE
                ? 'Announced December 16, 2026 · Windows on Steam · Launch time not announced yet'
                : RELEASE.disclaimer}
            </p>
          </div>

          <div className="shrink-0" aria-live="polite">
            {released ? (
              <p className="heading-display text-5xl text-starwhite sm:text-6xl">Out now</p>
            ) : (
              <>
                <div className="flex justify-center gap-2 lg:justify-end" aria-hidden>
                  {digits.map((d, i) => (
                    <span
                      key={i}
                      className="heading-display flex h-20 w-14 items-center justify-center rounded-lg border border-gold/40 bg-navy text-5xl text-starwhite shadow-inner sm:h-24 sm:w-16 sm:text-6xl"
                    >
                      {d}
                    </span>
                  ))}
                </div>
                <p className="mt-3 text-xs font-semibold uppercase tracking-[0.25em] text-gold lg:text-right">
                  {days === null ? 'Days to launch' : `${days} day${days === 1 ? '' : 's'} to launch`}
                </p>
                {weeks !== null && days !== null && days >= 7 && (
                  <p className="mt-1 text-xs text-muted lg:text-right">
                    {weeks} week{weeks === 1 ? '' : 's'}
                    {extraDays ? ` and ${extraDays} day${extraDays === 1 ? '' : 's'}` : ''}
                  </p>
                )}
              </>
            )}
          </div>
        </div>

        <div className="my-8 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent sm:my-10" />

        {/* Timeline */}
        <p className="mb-6 text-center text-xs font-semibold uppercase tracking-[0.25em] text-gold">
          The road to launch
        </p>

        {/* Horizontal (large screens) */}
        <div className="relative hidden lg:block">
          <div
            aria-hidden
            className="absolute top-[2.75rem] h-0.5 rounded-full bg-white/10"
            style={{ left: `calc(100% / ${2 * N})`, right: `calc(100% / ${2 * N})` }}
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-goldDark to-gold transition-[width] duration-1000 ease-out"
              style={{ width: `${position * 100}%` }}
            />
            {!released && reached >= 0 && (
              <span
                className="absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-starwhite shadow-[0_0_14px_4px_rgba(200,160,74,0.6)]"
                style={{ left: `${position * 100}%` }}
              />
            )}
          </div>
          <ol className="relative grid" style={{ gridTemplateColumns: `repeat(${N}, minmax(0, 1fr))` }}>
            {MILESTONES.map((m, i) => {
              const done = i <= reached
              const last = i === N - 1
              return (
                <li
                  key={m.date}
                  tabIndex={0}
                  className="group relative flex flex-col items-center px-1 text-center outline-none"
                >
                  <span className={`flex h-8 items-end text-[11px] font-semibold uppercase tracking-wider ${done || last ? 'text-gold' : 'text-muted'}`}>
                    {m.dateLabel}
                  </span>
                  <span className="flex h-6 items-center justify-center">
                    <span
                      className={
                        last
                          ? `relative block h-6 w-6 rounded-full border-2 border-gold ${done ? 'bg-gold' : 'bg-navy'} shadow-[0_0_18px_rgba(200,160,74,0.7)]`
                          : `block h-3.5 w-3.5 rounded-full border-2 ${done ? 'border-gold bg-gold' : 'border-gold/50 bg-navy'}`
                      }
                    >
                      {last && !done && (
                        <span className="absolute inset-0 rounded-full border-2 border-gold motion-safe:animate-ping" />
                      )}
                    </span>
                  </span>
                  <span className={`mt-2 text-sm font-semibold leading-snug ${done || last ? 'text-starwhite' : 'text-starwhite/60'}`}>
                    {m.label}
                  </span>
                  <span className="sr-only">
                    {done ? ' (done). ' : ' (upcoming). '}
                    {m.detail}
                  </span>
                  <span
                    aria-hidden
                    className="pointer-events-none absolute top-full z-10 mt-2 w-48 rounded-lg border border-gold/30 bg-navy px-3 py-2 text-xs leading-snug text-muted opacity-0 shadow-xl transition-opacity group-hover:opacity-100 group-focus:opacity-100"
                  >
                    {m.detail}
                  </span>
                </li>
              )
            })}
          </ol>
        </div>

        {/* Vertical (phones and tablets) */}
        <ol className="relative lg:hidden">
          <span aria-hidden className="absolute bottom-2 left-[7px] top-2 w-0.5 bg-white/10" />
          {MILESTONES.map((m, i) => {
            const done = i <= reached
            const last = i === N - 1
            const showToday = !released && i === reached + 1 && reached >= 0
            return (
              <li key={m.date} className="relative pb-6 last:pb-0">
                {showToday && (
                  <div className="relative mb-6 pl-8">
                    <span
                      aria-hidden
                      className="absolute left-[2px] top-1 h-3.5 w-3.5 rounded-full bg-starwhite shadow-[0_0_14px_4px_rgba(200,160,74,0.6)]"
                    />
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-starwhite">
                      Today{days !== null ? ` · ${days} days to go` : ''}
                    </p>
                  </div>
                )}
                <div className="relative pl-8">
                  <span
                    aria-hidden
                    className={`absolute left-0 top-1 block h-4 w-4 rounded-full border-2 ${
                      done ? 'border-gold bg-gold' : last ? 'border-gold bg-navy shadow-[0_0_14px_rgba(200,160,74,0.7)]' : 'border-gold/50 bg-navy'
                    }`}
                  />
                  <p className={`text-[11px] font-semibold uppercase tracking-wider ${done || last ? 'text-gold' : 'text-muted'}`}>
                    {m.dateLabel}
                  </p>
                  <p className={`text-base font-semibold ${done || last ? 'text-starwhite' : 'text-starwhite/70'}`}>
                    {m.label}
                    <span className="sr-only">{done ? ' (done)' : ' (upcoming)'}</span>
                  </p>
                  <p className="mt-0.5 text-sm leading-snug text-muted">{m.detail}</p>
                </div>
              </li>
            )
          })}
        </ol>

        <div className="my-8 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent sm:my-10 lg:mt-14" />

        {/* Wishlist + sources */}
        <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center">
          <a href={WISHLIST.steam} target="_blank" rel="noopener" className={linkBtn}>
            Wishlist on Steam <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
          <a href={WISHLIST.rsi} target="_blank" rel="noopener" className={linkBtn}>
            Wishlist on squadron42.com (RSI) <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
          <Link
            href="/release-date"
            className="text-center text-sm font-semibold text-gold transition-colors hover:text-goldDark sm:ml-2"
          >
            Every official statement →
          </Link>
        </div>
        {RELEASE.dateNote && (
          <p className="mx-auto mt-6 max-w-2xl text-center text-xs leading-relaxed text-muted">{RELEASE.dateNote}</p>
        )}
      </div>

      {/* While you wait */}
      <div className="mt-8 flex w-full max-w-5xl flex-col items-center gap-4 rounded-2xl border border-white/10 bg-navy/70 p-5 text-center backdrop-blur-sm sm:flex-row sm:justify-between sm:p-6 sm:text-left">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">While you wait</p>
          <p className="mt-1 text-sm leading-relaxed text-starwhite/85 sm:text-base">
            Star Citizen, the multiplayer game set in the same universe, is playable today. New
            accounts start with 50,000 UEC.
          </p>
        </div>
        <CTAButton trackingLabel="Tracker While You Wait" label="Fly while you wait" className="shrink-0" />
      </div>
    </section>
  )
}

// Defined here to avoid importing SITE in a client component (keeps bundle small)
const SITE_TAGLINE = 'Tracking Squadron 42 — the single-player campaign from Cloud Imperium Games'
