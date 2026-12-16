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
