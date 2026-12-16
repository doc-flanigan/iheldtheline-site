export const RELEASE = {
  year: 2027,
  // Human-readable window label — CIG's target is a quarter, not a full year.
  label: 'Q2 2027',
  windowStart: '2027-04-01',
  windowEnd: '2027-06-30',
  startLabel: 'Apr 2027',
  endLabel: 'Jun 2027',
  // The delay announcement that set this window — the countdown runs from here
  // to the start of the window while the window is still in the future.
  // When an exact date is announced, set these to that announcement instead.
  announced: '2026-12-16',
  announcedLabel: 'Dec 2026',
  disclaimer:
    'Q2 2027 was CIG\'s target window, set in the August 27, 2026 Letter from the Chairman after the 2026 target was dropped to avoid launching alongside GTA 6. CIG announced the exact date, June 30, 2027, on December 16, 2026.',
  windowPassedNote:
    'The Q2 2027 target window has ended without a confirmed release. CIG has not announced an updated date — this tracker will be updated when they do.',
  // Exact launch day, once CIG announces one (ISO YYYY-MM-DD). While null the
  // homepage tracks the window above; once set it counts down to this day.
  // Runbook: docs/release-date-announcement-runbook.md
  date: '2027-06-30' as string | null,
  dateLabel: 'June 30, 2027' as string | null,
  dateNote:
    'CIG announced the June 30, 2027 release date on December 16, 2026, with its Official Release Date Trailer and squadron42.com. Steam lists the same date (Windows). No launch time has been given.' as
      | string
      | null,
  lastVerified: '2026-12-16',
}

// Wishlist destinations shown on the homepage tracker. squadron42.com is RSI's official
// Squadron 42 site ("Wishlist now"); CIG's trailers say "Wishlist ... on Steam and squadron42.com".
export const WISHLIST = {
  steam: 'https://store.steampowered.com/app/4045720/Squadron_42/',
  rsi: 'https://squadron42.com/en/',
}

export type Milestone = {
  date: string // ISO day used for ordering and the "today" marker
  dateLabel: string
  label: string
  detail: string
}

// Homepage tracker timeline. Every entry is an official CIG milestone already on
// /release-date (and in the claims ledger); keep the two in step. The launch-party
// entry is squadron42.com's "pop-up parties happening in the 42 days to launch"
// (June 30 minus 42 days = May 19; CIG has not published dates or places).
export const MILESTONES: Milestone[] = [
  {
    date: '2012-10-10',
    dateLabel: 'Oct 2012',
    label: 'Announced',
    detail: 'Revealed with Star Citizen at GDC Online in Austin.',
  },
  {
    date: '2017-12-22',
    dateLabel: 'Dec 2017',
    label: 'Vertical slice',
    detail: 'First extended gameplay look, aboard an Idris.',
  },
  {
    date: '2023-10-21',
    dateLabel: 'Oct 2023',
    label: 'Feature complete',
    detail: 'Announced at CitizenCon 2953 with the "I Held the Line" showcase.',
  },
  {
    date: '2024-10-19',
    dateLabel: 'Oct 2024',
    label: 'Live gameplay demo',
    detail: 'First live on-stage playthrough of the prologue, at CitizenCon 2954.',
  },
  {
    date: '2026-05-25',
    dateLabel: 'May 2026',
    label: 'Content complete',
    detail: 'Every chapter playable from start to finish, per the Letter from the Chairman.',
  },
  {
    date: '2026-10-09',
    dateLabel: 'Oct 2026',
    label: 'Backer playtest',
    detail: 'Around 140 community members played it in Manchester; the Steam page opened Oct 10.',
  },
  {
    date: '2026-12-16',
    dateLabel: 'Dec 2026',
    label: 'Date announced',
    detail: 'Release Date Trailer and squadron42.com name June 30, 2027.',
  },
  {
    date: '2027-05-19',
    dateLabel: 'Final 42 days',
    label: 'Launch parties',
    detail: 'Pop-up parties worldwide in the 42 days to launch. Dates and places to come.',
  },
  {
    date: '2027-06-30',
    dateLabel: 'Jun 30, 2027',
    label: 'Launch',
    detail: 'Squadron 42 releases. No launch time has been given yet.',
  },
]
