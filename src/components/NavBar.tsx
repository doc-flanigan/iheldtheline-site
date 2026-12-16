'use client'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Menu, X } from 'lucide-react'
import CTAButton from '@/components/CTAButton'

// Primary links stay in the bar; the rest sit under "More" (desktop) and in a
// second group (mobile drawer). The logo links home, so there is no Home item.
const PRIMARY_LINKS = [
  { href: '/release-date', label: 'Release Date' },
  { href: '/news', label: 'News' },
  { href: '/cast', label: 'Cast' },
  { href: '/videos', label: 'Videos' },
  { href: '/faq', label: 'FAQ' },
]

const MORE_LINKS = [
  { href: '/steam', label: 'Squadron 42 on Steam' },
  { href: '/playtest-event', label: 'Playtest Event' },
  { href: '/gameplay', label: 'Gameplay' },
  { href: '/42nd-squadron', label: '42nd Squadron' },
  { href: '/worth-buying', label: 'Worth Buying?' },
  { href: '/about', label: 'About' },
]

export default function NavBar() {
  const [open, setOpen] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)
  const moreRef = useRef<HTMLLIElement>(null)

  useEffect(() => {
    if (!moreOpen) return
    const onClick = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) setMoreOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMoreOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [moreOpen])

  const linkClass = 'text-starwhite/80 hover:text-gold text-sm font-medium transition-colors'

  return (
    <header className="sticky top-0 z-50 bg-navyLight border-b-2 border-gold">
      <nav className="container-wide flex items-center justify-between h-14" aria-label="Main navigation">
        <Link
          href="/"
          className="font-display text-gold font-bold text-sm tracking-[0.15em] uppercase hover:text-goldDark transition-colors shrink-0"
        >
          I Held the Line
        </Link>

        {/* Desktop */}
        <div className="hidden lg:flex items-center gap-7">
          <ul className="flex items-center gap-7" role="list">
            {PRIMARY_LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className={linkClass}>
                  {label}
                </Link>
              </li>
            ))}
            <li ref={moreRef} className="relative">
              <button
                type="button"
                className={`${linkClass} inline-flex items-center gap-1`}
                aria-expanded={moreOpen}
                aria-haspopup="true"
                onClick={() => setMoreOpen(!moreOpen)}
              >
                More <ChevronDown size={14} className={`transition-transform ${moreOpen ? 'rotate-180' : ''}`} aria-hidden />
              </button>
              {moreOpen && (
                <ul
                  role="list"
                  className="absolute right-0 top-full mt-3 w-56 rounded-lg border border-gold/30 bg-navyLight py-2 shadow-2xl"
                >
                  {MORE_LINKS.map(({ href, label }) => (
                    <li key={href}>
                      <Link
                        href={href}
                        className="block px-4 py-2 text-sm text-starwhite/80 hover:bg-gold/10 hover:text-gold transition-colors"
                        onClick={() => setMoreOpen(false)}
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          </ul>
          <CTAButton
            trackingLabel="NavBar CTA"
            className="!px-4 !py-1.5 !text-xs"
            // A/B test ended 2026-10-02 (0/173 vs 1/159, no verdict possible
            // before the IAE freeze); ships the copy that won SCH's nav test.
            label="Claim 50K UEC Bonus"
          />
        </div>

        {/* Mobile toggle */}
        <button
          className="lg:hidden text-starwhite hover:text-gold transition-colors p-1"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile drawer */}
      {open && (
        <div className="lg:hidden bg-navyLight border-t border-gold/20 px-4 py-3">
          <ul className="grid grid-cols-2 gap-x-4" role="list">
            {PRIMARY_LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="block py-2 text-starwhite text-sm font-semibold hover:text-gold transition-colors"
                  onClick={() => setOpen(false)}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-3 border-t border-white/5 pt-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
            More
          </p>
          <ul className="grid grid-cols-2 gap-x-4" role="list">
            {MORE_LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="block py-2 text-starwhite/70 text-sm hover:text-gold transition-colors"
                  onClick={() => setOpen(false)}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="pt-3 pb-1">
            <CTAButton trackingLabel="NavBar Mobile CTA" label="Claim 50K UEC Bonus" className="!text-xs w-full justify-center" />
          </div>
        </div>
      )}
    </header>
  )
}
