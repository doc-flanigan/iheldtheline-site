# SEO desk

Shared to-do for this repo. Scott's SEO desk updates it after each review so Claude Code and the desk stay on the same list. Claude Code reads this file before any content, copy, metadata, schema, or SEO change, follows the Rules below, and when an Open item is finished moves that item to Done with the date and the PR or commit. Do not delete an item the SEO desk wrote.

Last updated: 2026-12-01

## Rules

From the SEO desk handoff, 2026-12-01. These apply on every Star Citizen site, including this one.

- Referral code is `STAR-GCQJ-N6NC`. New accounts get 50,000 UEC at signup. Never change the code.
- Scott checks the code daily. All copy, meta, schema, and ads must say "checked daily" or "verified daily", never "monthly". Show a visible "last verified" date driven from one source.
- Live Google Ads copy, which site wording should stay consistent with: headline "Verified Daily"; callout "Code Checked Daily"; callouts "50,000 UEC Signup Bonus", "Free Starter Guides", "Unofficial Fan Guide", "Plain-English Steps". The ad says "No Purchase Needed", so pages must plainly say a free account gets the bonus and that playing needs a game package.
- `https://dayonecitizen.com/referral-code` is the one canonical referral page. No other page or site should target "star citizen referral code"; link to it instead.
- Hub is dayonecitizen.com. Keep: starcitizenhelp.com, freeflyevent.com, iheldtheline.com, bestspacesim.com. Redirect after Jan 1, 2027: highestfundedgame, o7meaning, o7citizen, pledgemeaning, 42ndsquadron, verifytheverse, screferralreward, screferralbonus. For this repo the incoming redirect is 42ndsquadron.com to `https://iheldtheline.com/42nd-squadron` and `https://iheldtheline.com/odin-system`.
- Expired events: Free Fly ended Nov 27, 2026. Remove dated "upcoming" claims that have passed.
- This is an unofficial fan site. Do not add claims that are not already true. Do not invent lore, dates, or quotes. Do not rewrite a dated news entry in `src/data/news.ts` to sound current; those entries are the record of what was published that day.

On this repo the one "last verified" source is already `https://dayonecitizen.com/api/referral-verified`, read in `src/lib/referral-verified.ts`. Do not hardcode a second date.

## Open

Priority is for this site as of the 2026-12-01 review. Leave the box here until the work is done, then move the whole item to Done.

- [ ] **1. Fix the /odin-system snippet (IDEA-010).** Google Search Console, 2026-09-01 to 2026-11-30: `https://iheldtheline.com/odin-system` had 2 clicks, 13,874 impressions, 0.01% CTR, average position 9.39. That is the second-largest impression count on this domain, after the expired playtest. Queries behind the row: "odin system", "odin system star citizen", "42nd squadron". The page already answers the query in the first paragraph (`src/app/odin-system/page.tsx` lines 98–109) and in its FAQ (lines 29–33), but the title and meta description do not lead with that answer. Rewrite the title and description in `src/app/odin-system/page.tsx` lines 9–16, the open-graph title and description on lines 14–16, and the page-header description on line 90, so the snippet says what the Odin system is (Squadron 42's setting, a white-dwarf system) in the first words. Use only the facts already on the page. Also tighten the one-line entry in `public/llms.txt` line 20 and keep the FAQ answer in `src/data/faq.ts` lines 107–109 consistent with the new title. Do not add lore that is not already on the page. Same review, smaller: `/cast` had 1 click, 2,540 impressions, position 10.16. Title and description are `src/app/cast/page.tsx` lines 11–18. Tighten that snippet only after the Odin title is done, and do not invent cast roles.

- [ ] **2. Get the landing pages ready for the 42ndsquadron.com redirect (IDEA-010, phase-out).** The phase-out sheet says redirect 42ndsquadron.com after Jan 1, 2027 to `https://iheldtheline.com/42nd-squadron` and `https://iheldtheline.com/odin-system`. In the same 91-day window 42ndsquadron.com had 2 clicks and 129 impressions; its `/odin-system` had 0 clicks, 76 impressions, position 6.16, overlapping this site's Odin page. Destination pages that must read as the obvious home, with a title and first paragraph that match the query, are:
  - `/odin-system` — `src/app/odin-system/page.tsx` (the snippet work is item 1)
  - `/42nd-squadron` — `src/app/42nd-squadron/page.tsx` metadata lines 14–21. The visible header description on line 121 calls Squadron 42 an "upcoming" campaign. The game is still unreleased (Q2 2027), so that word can stay. Make sure the title and the opening paragraph (lines 132–138) still answer "what is the 42nd Squadron" in the first sentence.
  - `/ships` — `src/app/ships/page.tsx` lines 13–19. Lore for the old domain also lives here.
  - `/answer-the-call` — `src/app/answer-the-call/page.tsx` lines 13–20.
  `next.config.mjs` lines 18–35 only redirect `www` and the vercel.app alias to the apex. Do not add a 42ndsquadron.com redirect in this repo; the 301 is configured on that domain. Do not link out to 42ndsquadron.com. See Waiting on Scott before changing the "merged 2026-10-01" note in `CLAUDE.md` lines 53–55.

- [ ] **3. Point referral-code mentions at the canonical page, and say the account is free.** No title, H1, or keyword on this site targets "star citizen referral code". `src/data/site.ts` lines 8–27 do not list it. Do not add that phrase to a title, meta description, or keyword list. Several pages still explain the code and the 50,000 UEC bonus as if they were the referral page. On each of these, link the words "referral code" to `https://dayonecitizen.com/referral-code`, keep the RSI enlist CTA, and say in plain text that a free account gets the bonus and that playing the game needs a game package:
  - `src/app/answer-the-call/page.tsx` line 44 (FAQ), lines 144–145 (body; this one already says creating an account is free), and lines 151–154 (CTA card).
  - `src/app/42nd-squadron/page.tsx` lines 330–333.
  - `src/app/worth-buying/page.tsx` lines 316–319.
  - `src/app/sq42-vs-star-citizen/page.tsx` lines 311–313. Lines 314–319 already link the hub homepage; the referral sentence still needs the `/referral-code` URL.
  - `src/components/Footer.tsx` lines 34–36 (bonus sentence) and line 108 (affiliate disclosure, which names `STAR-GCQJ-N6NC`). Keep the code and the disclosure. Add the canonical link beside the bonus sentence. Do not turn the footer into a referral landing page.
  - `src/app/page.tsx` lines 247–262 is a play-now CTA plus a link to the hub homepage. It does not say "referral code". Leave the headline alone; if a referral sentence is added here, it must link to the canonical page.

- [ ] **4. Take the finished October 2026 playtest out of "upcoming" voice.** Free Fly ended Nov 27, 2026. This repo has no Free Fly page and no "free fly" copy, so there is nothing to remove for that event. The invite-only Squadron 42 playtest ran October 9–11, 2026 and the page already says so (`src/app/playtest-event/page.tsx` lines 32–34 and the "Wrapped" eyebrow on line 164). Do not regress that past tense. What still reads as if the event is ahead, or as if "shortly afterwards" is still a live promise dated only to mid-October:
  - `src/app/playtest-event/page.tsx` line 116: JSON-LD `eventStatus` is still `https://schema.org/EventScheduled` for an event whose `endDate` is `2026-10-11`. Schema.org has no "completed" event status. Stop marking it scheduled. Keep the start and end dates if the Event node stays.
  - Same file, line 90 and line 230: "photos from the weekend will be shared soon." That is an undated upcoming claim from the October 12 recap. Do not invent that the photos were published. See Waiting on Scott before deleting it.
  - Same file, lines 77–82: the site's own FAQ voice still says the release date comes "shortly after this playtest" and that CIG "will make" further announcements during the sessions. The sessions are over. Keep CIG's sentence as a quotation. Say the October 12 recap gave no date. Do not invent a newer "no date yet" stamp.
  - `src/app/release-date/page.tsx` lines 183–194 (opening paragraph, "will be announced shortly after" plus "as of October 13"), lines 232–236 ("a specific release date is due shortly after"), and the FAQ answer on lines 117–118.
  - `src/app/steam/page.tsx` line 42: "a specific release date would follow shortly after the October playtest." Keep it as what the August 27 letter said; do not leave it as the page's current forecast.
  - `public/llms.txt` line 11 ("a specific release date follows shortly afterwards"), line 32 ("will be announced shortly after" the October 9–10 sessions), line 35 (present tense "is an invite-only event" for a finished event), and line 37 ("As of October 9, 2026").
  - Do not edit the historical entries in `src/data/news.ts` (the "coming soon" photos line around line 18, the October 9 entry around line 39, and the August 27 letter around line 51). Do not alter quotations. The "this November" GTA 6 sentence in `src/app/release-date/page.tsx` line 114 is inside a quotation from the August 27 letter; leave the quote as printed.
  - `src/app/faq/page.tsx` line 74 ("FAQ coming soon") renders only when `FAQ` is empty. `src/data/faq.ts` is populated, so that sentence is not on the page. Leave it.

- [ ] **5. Referral-check wording already says daily. Do not hunt for a "monthly" string to rewrite.** Reviewed 2026-12-01. `src/components/CodeLastVerified.tsx` line 6 already renders "Code last verified: {date} · Checked daily", fed by `src/lib/referral-verified.ts` lines 1–6 (Doc's daily check, one network source). That wording landed in commit `f29a254`. There is no "checked monthly" or "verified monthly" referral string in copy, meta, or schema. Do not change these lookalikes, which are not the referral check:
  - `src/app/sitemap.ts` `changeFrequency: 'monthly'` (lines 26, 49, 54, 59, 64, 69, 79, 84, 89, 94, 99, 104, 114, 120, and the cast and news maps). That is crawl frequency.
  - "Monthly report" copy about CIG's Squadron 42 development reports, including `src/app/page.tsx` line 38, `src/app/gameplay/page.tsx` line 46, `public/llms.txt` lines 8 and 39, and the historical entries in `src/data/news.ts`.
  The only date to watch is the fetch fallback in `src/lib/referral-verified.ts` line 7 (`November 17, 2026`), used only when the dayonecitizen.com request fails. Do not type a new date over it. If the live footer is stuck on that fallback, fix the fetch. Confirming the live badge is in Waiting on Scott. When that confirmation is in, move this item to Done with the date and "no copy change".

## Waiting on Scott

- **42ndsquadron.com timing.** `CLAUDE.md` lines 53–55 say the domain merged on 2026-10-01 and already 301s to `/42nd-squadron`. The 2026-12-01 phase-out sheet still lists the redirect as after Jan 1, 2027, to both `/42nd-squadron` and `/odin-system`. Destination-page prep (Open item 2) can proceed either way. Do not edit `CLAUDE.md`'s merge note, and do not change DNS, until Scott says which date is right.
- **Live "last verified" badge.** Confirm the footer is showing the date from `https://dayonecitizen.com/api/referral-verified`, not the bundled fallback of November 17, 2026 (`src/lib/referral-verified.ts` line 7). Do not invent a replacement date in this repo.
- **Playtest photos and any release date after October 13.** Open item 4 must not claim the weekend photos were published, and must not claim a release date was or was not announced after the October 12 recap, unless Scott points at a newer official CIG source. Until then, quote the October sources and stop writing the site's own voice in future tense.

## Done

Nothing has been moved here yet. When an Open item is finished, move the whole item here. Keep the original wording, and add the finish date and the PR or commit. Do not delete it.
