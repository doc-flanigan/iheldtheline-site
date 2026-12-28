import type { Metadata } from 'next'
import Link from 'next/link'
import PageHeader from '@/components/PageHeader'
import Sidebar from '@/components/sidebar/Sidebar'
import { PageSources } from '@/components/PageSources'
import { SITE } from '@/data/site'
import { WISHLIST } from '@/data/release'

export const metadata: Metadata = {
  title: 'Squadron 42 Release Date: June 30, 2027',
  description:
    'Squadron 42 releases June 30, 2027. CIG announced the date on Dec 16, 2026 with a release date trailer. Every official CIG statement on timing.',
  alternates: { canonical: '/release-date' },
  openGraph: {
    title: 'Squadron 42 Release Date: June 30, 2027 — Every Official CIG Statement',
    description:
      'CIG announced June 30, 2027 as the Squadron 42 release date on December 16, 2026. Every official statement, from the 2012 announcement to the date.',
    url: '/release-date',
    images: [
      {
        url: '/images/headers/release-date.jpg',
        width: 1920,
        height: 822,
        alt: 'Close-up of a Star Citizen capital ship\'s armored engine section erupting in orange thruster flame as blue light streaks past in deep space.',
      },
    ],
  },
}

const STATEMENTS = [
  {
    date: 'December 2026',
    summary:
      'Release date announced (December 16, 2026): CIG published the "Official Release Date Trailer" on the official Squadron 42 YouTube channel and relaunched squadron42.com, which reads "Squadron 42 available on June 30 2027." Steam switched its planned release from Q2 2027 to June 30, 2027 the same day, still Windows only, with no price or pre-purchase yet. CIG had flagged a "Squadron 42 Intel Drop" for December 16 in its December 14 This Week in Star Citizen. squadron42.com also says CIG will hold pop-up launch parties around the world in the 42 days before launch, with dates and locations still to come. June 30 is the last day of the Q2 2027 window set in August. No launch time has been given.',
    sourceLabel: 'Official Squadron 42 YouTube — Release Date Trailer',
    sourceUrl: 'https://www.youtube.com/watch?v=D2PJzlonUYw',
  },
  {
    date: 'August 2026',
    summary:
      'Letter from the Chairman (August 27, 2026): Squadron 42 is delayed out of 2026 to Q2 2027. Chris Roberts wrote: "We have taken a look at the release windows at the start of 2027, and decided that Q2 provides a better time for Squadron 42 to release." He gave Grand Theft Auto 6 as the reason — there is "no way" he wants his "spiritual successor to Wing Commander, a game that has had twelve years of blood, sweat and tears invested into it" launching "into the attention buzz saw of GTA6," because "While GTA6 isn’t launching on PC this November, pretty much all outlets and most content creators will be all over it, not leaving a lot of room for other coverage." Roberts confirmed the original plan had been to ship in Q4 2026 around IAE. He also said a small number of original backers and long-time content creators will play the game on October 9 and 10, that CIG will make "further announcements about our release plans during this time," and that a specific release date will follow "shortly afterwards."',
    sourceLabel: 'RSI Comm-Link — Letter From The Chairman',
    sourceUrl:
      'https://robertsspaceindustries.com/en/comm-link/transmission/21301-Letter-From-The-Chairman',
  },
  {
    date: 'May 2026',
    summary:
      'Letter from the Chairman (May 25, 2026): Chris Roberts restated the goal to "push Squadron 42 toward Beta and release in 2026." The game is content complete, all chapters are "fully playable from beginning to end" with regular internal playthroughs, and the campaign is over forty hours long. Remaining work: polish, optimization, and bug fixing.',
    sourceLabel: 'RSI Comm-Link — Letter From The Chairman',
    sourceUrl:
      'https://robertsspaceindustries.com/en/comm-link/transmission/20960-Letter-From-The-Chairman',
  },
  {
    date: 'October 2024',
    summary:
      'CitizenCon 2954: CIG announced a 2026 launch window during the first live gameplay demonstration of Squadron 42. Campaign length stated as 30 to 40 hours.',
    sourceLabel: 'RSI Comm-Link — CitizenCon 2954 Recap',
    sourceUrl:
      'https://robertsspaceindustries.com/en/comm-link/citcon-featured-content/20262-CitizenCon-2954-Recap',
  },
  {
    date: 'October 2023',
    summary:
      'CitizenCon 2953: Cloud Imperium Games announced Squadron 42 had reached feature-complete status — all planned gameplay features implemented, project entering the polishing phase. The "I Held the Line" 26-minute showcase was released.',
    sourceLabel: 'RSI Comm-Link — I Held the Line',
    sourceUrl:
      'https://robertsspaceindustries.com/en/comm-link/transmission/19453-Squadron-42-I-Held-The-Line',
  },
  {
    date: 'October 2020',
    summary:
      'Letter from the Chairman (October 10, 2020): Chris Roberts confirmed Squadron 42 would not release that year and declined to give a new date — "it will be done when it is done." This was the last official word on timing until the feature-complete announcement three years later.',
    sourceLabel: 'RSI Comm-Link — Letter From The Chairman',
    sourceUrl:
      'https://robertsspaceindustries.com/en/comm-link/transmission/17805-Letter-From-The-Chairman',
  },
  {
    date: 'December 2017',
    summary:
      'The "vertical slice" — the first extended look at Squadron 42 gameplay, showing Navy life aboard an Idris and a rescue mission — was published in CIG\'s Holiday Special on the official Star Citizen YouTube channel on December 22, 2017.',
    sourceLabel: 'Official Star Citizen YouTube — Holiday Special 2017',
    sourceUrl: 'https://www.youtube.com/watch?v=tpVzJiarjvc',
  },
  {
    date: '2015–2016',
    summary:
      'A 2016 release window was promoted at CitizenCon 2015. The game did not ship in 2016, and its expected CitizenCon 2946 gameplay demo was pulled. In the November 2016 anniversary letter, CIG adopted the no-hard-dates stance it kept for the next eight years.',
    sourceLabel: 'RSI Comm-Link — Monthly Studio Report, October 2016',
    sourceUrl:
      'https://robertsspaceindustries.com/en/comm-link/transmission/15587-Monthly-Studio-Report-October-2016',
  },
  {
    date: 'October 2012',
    summary:
      'Squadron 42 was announced together with Star Citizen by Chris Roberts at GDC Online in Austin on October 10, 2012, pitched as the campaign\'s Wing Commander-style single-player component.',
    sourceLabel: 'RSI Comm-Link — A Message From Chris Roberts',
    sourceUrl:
      'https://robertsspaceindustries.com/en/comm-link/transmission/12730-A-Message-From-Chris-Roberts',
  },
]

type Faq = {
  q: string
  a: string
  source?: { label: string; url: string }
  // Reader handoff to the hub, shown under the answer.
  handoff?: { before: string; label: string; url: string }
}

const faqs: Faq[] = [
  {
    q: 'When does Squadron 42 come out?',
    a: 'Squadron 42 releases on June 30, 2027. CIG announced the date on December 16, 2026 with its Official Release Date Trailer and the relaunched squadron42.com, which reads "Squadron 42 available on June 30 2027." Steam lists the same date. It is the last day of the Q2 2027 window Chris Roberts set in the August 27, 2026 Letter from the Chairman.',
  },
  {
    q: 'Does Squadron 42 have an exact release date?',
    a: 'Yes: June 30, 2027, announced December 16, 2026. It is the first exact day CIG has ever given for Squadron 42. The studio had avoided hard dates since the promoted 2016 window was missed; from late 2016 to late 2024 its only answer on timing was "it will be done when it is done." CIG has not given a launch time.',
  },
  {
    q: 'Is Squadron 42 finished?',
    a: 'It is feature complete (announced October 2023) and, per the May 2026 Letter from the Chairman, content complete — all chapters fully playable from beginning to end, with the team running regular internal playthroughs. Remaining work is polish, optimization, and bug fixing as the game is prepared for Beta. The August 2026 delay to Q2 2027 was attributed to the competitive launch calendar around GTA 6, not to unfinished content.',
  },
  {
    q: 'How long is Squadron 42?',
    a: 'Over forty hours, per the May 2026 Letter from the Chairman. At CitizenCon 2954 the campaign was described as 30 to 40 hours.',
  },
  {
    q: 'Why was Squadron 42 delayed to 2027?',
    a: 'To stay clear of Grand Theft Auto 6. In the August 27, 2026 Letter from the Chairman, Chris Roberts said there is "no way" he wants his "spiritual successor to Wing Commander, a game that has had twelve years of blood, sweat and tears invested into it" launching "into the attention buzz saw of GTA6." He noted that "While GTA6 isn’t launching on PC this November, pretty much all outlets and most content creators will be all over it, not leaving a lot of room for other coverage." The delay was framed as a marketing-calendar decision rather than a development one.',
  },
  {
    q: 'When did CIG announce the Squadron 42 release date?',
    a: 'On December 16, 2026, with the Official Release Date Trailer on the Squadron 42 YouTube channel and the relaunched squadron42.com. In the August 27, 2026 Letter from the Chairman, Chris Roberts had said: "We\'ll be making further announcements about our release plans during this time and a specific release date shortly afterwards," referring to the October 9–11, 2026 backer and content-creator playtest. The date came about two months after that event. See the playtest event page for details.',
  },
  {
    q: 'Has Squadron 42 been delayed before?',
    a: 'Yes, repeatedly. A 2016 release window promoted at CitizenCon 2015 was missed; in October 2020 Chris Roberts confirmed there would be no release that year and gave no new date; and the 2026 window announced at CitizenCon 2954 was dropped in August 2026 in favour of Q2 2027. In December 2026 CIG set June 30, 2027, inside that window.',
  },
  {
    q: 'Do I need Star Citizen to play Squadron 42?',
    a: 'No. Squadron 42 is a standalone single-player game set in the same universe. Star Citizen, the multiplayer game, has no single-player campaign mode — the two are separate titles.',
  },
  {
    q: 'Is Squadron 42 included with Star Citizen?',
    a: 'No, Squadron 42 is a separate game. As of October 2026, the Star Citizen game package on the RSI store, the First Flight Pack, lists the Star Citizen download and not Squadron 42.',
    source: {
      label: 'RSI Store — Star Citizen First Flight Pack',
      url: 'https://robertsspaceindustries.com/en/pledge/Packages/Star-Citizen-First-Flight-Pack',
    },
  },
  {
    q: 'Does Squadron 42 have a referral code?',
    a: 'CIG has not announced one for Squadron 42. RSI\'s referral program is for Star Citizen: a new player who enters a code when creating an account gets 50,000 UEC to spend in that game.',
    source: {
      label: 'RSI — Referral Program',
      url: 'https://robertsspaceindustries.com/en/referral-program',
    },
    handoff: {
      before: 'Trying Star Citizen while you wait? See how to get the ',
      label: '50,000 UEC sign-up bonus for new players',
      url: 'https://dayonecitizen.com/referral-code',
    },
  },
]

export default function ReleaseDatePage() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  }

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Release Date',
        item: `${SITE.url}/release-date`,
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <PageHeader
        eyebrow="Release Date Tracker"
        title="Squadron 42 Release Date"
        description="Squadron 42 releases June 30, 2027. Every official statement from Cloud Imperium Games on its release, newest first. No speculation — CIG sources only."
        image="/images/headers/release-date.jpg"
        imageAlt="Close-up of a Star Citizen capital ship's armored engine section erupting in orange thruster flame as blue light streaks past in deep space."
      />
      <main className="container-wide py-12 sm:py-16">
        <div className="flex gap-12 items-start">
          <div className="flex-1 min-w-0">
            {/* Direct answer */}
            <p className="max-w-2xl text-base leading-relaxed text-muted mb-10">
              <strong className="text-starwhite">
                Squadron 42 releases on June 30, 2027.
              </strong>{' '}
              Cloud Imperium Games announced the date on December 16, 2026 with its{' '}
              <a
                href="https://www.youtube.com/watch?v=D2PJzlonUYw"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold hover:text-goldDark transition-colors"
              >
                Official Release Date Trailer
              </a>{' '}
              and the relaunched{' '}
              <a
                href="https://squadron42.com/en/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold hover:text-goldDark transition-colors"
              >
                squadron42.com
              </a>
              , which reads &ldquo;Squadron 42 available on June 30 2027.&rdquo; The{' '}
              <a
                href={WISHLIST.steam}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold hover:text-goldDark transition-colors"
              >
                Steam store page
              </a>{' '}
              lists the same date, Windows only (
              <Link href="/steam" className="text-gold hover:text-goldDark transition-colors">
                what the Steam page shows
              </Link>
              ). It is the last day of the Q2 2027 window
              Chris Roberts set in the{' '}
              <a
                href="https://robertsspaceindustries.com/en/comm-link/transmission/21301-Letter-From-The-Chairman"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold hover:text-goldDark transition-colors"
              >
                Letter from the Chairman of August 27, 2026
              </a>
              , which moved the game out of 2026 to avoid launching alongside Grand Theft
              Auto 6. That letter promised a specific date shortly after the October 2026{' '}
              <Link href="/playtest-event" className="text-gold hover:text-goldDark transition-colors">
                backer playtest
              </Link>
              ; it came about two months later. CIG has not given a launch time, a price or
              a pre-purchase option yet.
            </p>

            {/* What we know summary */}
            <div className="card-surface p-6 mb-14 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold mb-4">
                What We Know
              </p>
              <ul className="space-y-2 text-sm text-muted leading-relaxed list-disc list-inside">
                <li>
                  <span className="text-starwhite font-semibold">June 30, 2027</span> is the
                  release date, announced December 16, 2026. No launch time has been given.
                </li>
                <li>
                  The game was{' '}
                  <span className="text-starwhite font-semibold">delayed out of 2026</span> to
                  avoid launching into what Chris Roberts called &ldquo;the attention buzz saw
                  of GTA6.&rdquo;
                </li>
                <li>
                  Campaign is{' '}
                  <span className="text-starwhite font-semibold">40+ hours</span> long,
                  confirmed in the May 2026 Letter from the Chairman.
                </li>
                <li>
                  All chapters are{' '}
                  <span className="text-starwhite font-semibold">
                    fully playable internally
                  </span>{' '}
                  as of the May 2026 letter, with regular full playthroughs.
                </li>
                <li>
                  Feature-complete status was reached in{' '}
                  <span className="text-starwhite font-semibold">October 2023</span>;
                  the game is now content complete and being prepared for Beta.
                </li>
                <li>
                  The August 2026 letter set a{' '}
                  <span className="text-starwhite font-semibold">Q2 2027 window</span> and
                  promised a specific date &ldquo;shortly afterwards&rdquo; the October 2026
                  playtest. June 30 is the last day of that window.
                </li>
                <li>
                  CIG plans{' '}
                  <span className="text-starwhite font-semibold">pop-up launch parties</span>{' '}
                  around the world in the 42 days before launch; dates and locations are
                  still to come, per squadron42.com.
                </li>
                <li>
                  The original plan was to ship in{' '}
                  <span className="text-starwhite font-semibold">Q4 2026 around IAE</span> —
                  Roberts confirmed this when announcing the move to Q2 2027.
                </li>
                <li>
                  Squadron 42&rsquo;s Steam page lists June 30, 2027, Windows only. It is still
                  wishlist only: no price, pre-purchase or demo yet.{' '}
                  <a
                    href={WISHLIST.steam}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gold hover:text-goldDark transition-colors"
                  >
                    Wishlist it on Steam
                  </a>{' '}
                  or read our guide to{' '}
                  <Link href="/steam" className="text-gold hover:text-goldDark transition-colors">
                    Squadron 42 on Steam
                  </Link>
                  .
                </li>
              </ul>
              <p className="mt-4">
                <a
                  href="https://squadron42.com/en/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gold text-xs hover:text-goldDark transition-colors"
                >
                  Source: squadron42.com (December 2026) →
                </a>
              </p>
            </div>

            {/* Timeline of statements */}
            <section className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold mb-8">
                Official Statements — Newest First
              </p>
              <div className="relative">
                <div
                  className="absolute left-[1px] top-2 bottom-0 w-px timeline-line"
                  aria-hidden
                />
                <div className="space-y-10">
                  {STATEMENTS.map((s, i) => (
                    <div key={i} className="relative pl-8">
                      <div
                        className="absolute left-[-5px] top-1.5 w-3 h-3 rounded-full bg-gold shadow-[0_0_8px_rgba(200,160,74,0.5)]"
                        aria-hidden
                      />
                      <p className="text-gold text-xs font-semibold uppercase tracking-[0.15em] mb-1">
                        {s.date}
                      </p>
                      <p className="text-muted text-sm leading-relaxed mb-2">{s.summary}</p>
                      <a
                        href={s.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gold text-xs hover:text-goldDark transition-colors"
                      >
                        {s.sourceLabel} →
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* FAQ */}
            <section className="max-w-2xl mt-16">
              <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold mb-3">
                Release Date — FAQ
              </h2>
              <div className="space-y-4">
                {faqs.map(({ q, a, source, handoff }) => (
                  <div key={q} className="card-surface p-5">
                    <h3 className="text-starwhite font-semibold text-sm">{q}</h3>
                    <p className="text-muted text-sm leading-relaxed mt-2">{a}</p>
                    {handoff && (
                      <p className="text-muted text-sm leading-relaxed mt-2">
                        {handoff.before}
                        <a
                          href={handoff.url}
                          className="text-gold hover:text-goldDark transition-colors"
                        >
                          {handoff.label}
                        </a>
                        .
                      </p>
                    )}
                    {source && (
                      <p className="mt-2">
                        <a
                          href={source.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gold text-xs hover:text-goldDark transition-colors"
                        >
                          Source: {source.label} →
                        </a>
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          </div>

          <Sidebar />
        </div>
      </main>

      <PageSources route="/release-date" />
    </>
  )
}
