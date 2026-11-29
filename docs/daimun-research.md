# daimun.app: ideas, time sources and coverage

All pages, files and API responses below were read on **2026-11-29** (Sunday, Tampa) with read-only
requests, no login and no form submission. **Saw** = in a page, shipped file or public response.
**Claim** = the site says so. **Inferred** = my conclusion. **Unknown** = server side or not found.

Nothing here is a source for this repo's records. Per [AGENTS.md](../AGENTS.md), re-read each
masjid's own channel before adding any value.

## Short answers

1. **Ideas:** show upcoming time changes, add a static page per masjid with search-engine data,
   build a maintainer check that compares records with masjids' own timetable feeds, and plan Eid
   and Ramadan listings. Skip accounts, community features, calculated adhan columns and IP
   location.
2. **Times:** adhan is calculated in the visitor's browser. Iqama and Jumu'ah are stored per masjid
   in daimun's database, edited by a signed-in admin or, for daily iqama except Maghrib, synced by
   the server from third-party timetable services. Old values never expire. Several differ from the
   masjid's own site today.
3. **More masjids:** yes, selectively. daimun lists 16 records in the seven counties that this repo
   lacks (13 visible, 3 hidden). Add Pinellas County and JSMC with times after the checks noted
   below, add several others without daily times, and leave the unverified ones out.

## 1. Ideas and features

### What daimun has

Saw: a next-prayer countdown, nearest sorting, favourites, "List" and "Wheel" views, per-masjid
pages (`/?masjid=<id>`) with calculated adhan beside iqama, a "Tomorrow: Fajr → …" notice, an
[all-times table](https://daimun.app/prayer-times) with save-image, share and print, Hijri date,
report and directions buttons, [Eid times](https://daimun.app/eid-times) (none posted for the next
season), Ramadan programs, events, janaza notices, Qibla, a TV display (`/tv/<id>`), a
[widget with browser notifications](https://daimun.app/prayer-widget), volunteer, charity,
[bill-sponsoring](https://daimun.app/deeds) and guide pages, a
[roadmap](https://daimun.app/roadmap), and an
[iOS app](https://apps.apple.com/us/app/daimun/id6772403917) (version 1.1.3; the listing claims
widgets, Shortcuts, janaza alerts and, for admins, sign-board photo extraction). The Android app is
a sign-up for testing. Routes and features come from
[main-D61x9X1o.js](https://daimun.app/assets/main-D61x9X1o.js) and its lazy chunks.

### Already here

Pins, Nearest, map, search, next prayer and countdown, share and per-masjid links, dark mode,
installable manifest, What's new, wrong-time reports, dated periods, source and checked date, and a
public data file (`src/features/directory/`, `src/lib/`, `src/pages/`,
[decisions.md](decisions.md)).

### Worth doing, best value for effort first

| Rank | Idea | Here today | Effort | Notes |
| --- | --- | --- | --- | --- |
| 1 | **Upcoming change notice** ("From Thursday: Asr 3:50") | `src/lib/schedule.ts` uses periods and shows tomorrow's Fajr after Isha; I found no advance notice of a changed time | Low | The dates are already in `iqamaPeriods`. Highest visitor value. |
| 2 | **Drift check for maintainers**: a script that compares a record with the feed the masjid's own site links or embeds, and reports differences | Weekly manual recheck | Medium | Report only; a person still verifies and merges. Check each vendor's terms first (not reviewed here beyond [prayer-times-research.md](prayer-times-research.md)). |
| 3 | **Static page per masjid**, `Mosque` structured data and a sitemap | Hash links only; no JSON-LD or sitemap found in `src/` or `public/` | Low to medium | Helps "<masjid> iqama time" searches. Do not bake expiring times into the HTML. |
| 4 | **Eid prayer times**, then Ramadan taraweeh/qiyam, as dated optional fields | None | Medium | Seasonal and useful. Needs an owner decision, because scope is a link page ([decisions.md](decisions.md)). Entries must expire. |
| 5 | **Short per-masjid note** (khutbah language, Fajr and Isha only, building hours) | Venue and time meaning only | Low | Only from the masjid's own channel. daimun uses it for language and access notes. |
| 6 | **Print stylesheet** for the table | None found | Low | Keep the checked dates on paper, since a printout outlives the expiry rule. |

### Skip

- **Accounts, admin editing, events, janaza, announcements, volunteers, charity, bill sponsoring,
  push notifications:** need a backend and moderation, and are outside the agreed scope.
- **Calculated adhan column:** version 1 shows only confirmed iqama and Jumu'ah. daimun's column
  also differs from a masjid's own (ISONET below).
- **IP-based location:** daimun calls `https://ipapi.co/json/` on load without asking (saw, network
  log). This site asks only on a tap and never sends the location.
- **ZIP fallback, "Far" badges, Wheel view:** low value beside Nearest, miles, search and the map.
- **Qibla, Hijri date, TV display, embed widget, native app:** off scope or well served elsewhere.
  Hijri dates also depend on sighting; daimun showed 19 Jumada al-Thani on a masjid page and 18 on
  its all-times page the same morning.
- **Service worker:** daimun serves none (`/sw.js` returns the app's HTML); this repo decided
  against one.

## 2. How daimun gets prayer times

### Pipeline (saw)

The site is a client-rendered app on Netlify (response headers of <https://daimun.app/>). Records
come from one public call, made with the anonymous Supabase key shipped in the bundle:
`GET https://qwydfsqcarkfkyeeuonr.supabase.co/functions/v1/server/mosques`. It returned 49 records,
4 with `temporarilyHidden`; the home page shows 45.

Relevant fields: `latitude`, `longitude`, `calculationMethod`, `asrMethod`, `iqamaTimes`,
`offeredPrayers`, `scheduledTimeChanges`, `timeSync` (`source.provider`, `source.id`, `enabled`,
`ignore`, `applied`, `created`, `changedAt`), `autoUpdatedAt`, `updatedAt`, `note`.

**Adhan is calculated.**
[iqamaCalculator-DRSjTC89.js](https://daimun.app/assets/iqamaCalculator-DRSjTC89.js) bundles an
astronomical library whose method names and parameters match
[Adhan JavaScript](https://github.com/batoulapps/adhan-js/blob/master/METHODS.md) (identity
inferred). The call defaults are `calculationMethod||"NorthAmerica"` (ISNA, 15°/15°) and
`asrMethod||"Standard"`. Records can override them: Masjid Omar uses Karachi/Hanafi; Al-Khaliq and
Hamza use Muslim World League/Hanafi.

**Iqama is a stored rule.** Same file:

Abridged:

```js
if(typeof m=="string")d=m;
else if(m.type==="fixed"&&m.time)d=m.time;
else if(m.type==="offset"&&m.minutes!==void 0){…adhan plus minutes}
else d=N(o[h]);            // unknown rule: the calculated adhan is shown as iqama
return Tt(d,h,i,s)         // a dated scheduledTimeChanges entry overrides it
```

Jumu'ah is `iqamaTimes.jumuah[].khutbah`. An unrecognised shape falls back to a hard-coded
`{khutbah:"12:45 PM"}`.

**Where the stored values come from**

- Admin edits: `PUT /mosques/{id}` and `/mosques/{id}/scheduled-changes` with a signed-in token
  ([EditPage-B08hvg5Y.js](https://daimun.app/assets/EditPage-B08hvg5Y.js)). Whether a given editor
  is masjid staff or the daimun team is **unknown**.
- Auto-sync: an admin panel calls `/mosques/{id}/timesync` ("Follow the timetable you already
  publish online"). The client names AthanPlus, themasjidapp.org, MasjidBox and Mawaqit; the data
  also has `mohid` and `icopc`. Counts across 49 records: manual 19, Mawaqit 16, themasjidapp 5,
  AthanPlus 5, MasjidBox 2, MOHID 1, ICOPC 1. Synced future changes appear as
  `scheduledTimeChanges` with `source:"timesync"`.
- **Claim** (same panel): sync covers Fajr, Dhuhr, Asr and Isha, with "a heads-up the day before";
  "Maghrib and Jumuah are always set here"; unticked prayers are set by hand and manual edits are
  not undone.
- A separate admin button posts to `/mosques/{id}/scrape` ("Synced N times from website").
- **Unknown:** how the server fetches or parses vendors, how often it runs, what it does when a feed
  fails, and whether vendors permit it. `autoUpdatedAt` values ranged from 2026-11-07 to
  2026-11-29, which shows last changes, not a schedule.
- The iOS listing **claims** admins can scan a sign-board photo; the [marketing page](https://daimun.app/assets/MarketingPage-Dr2dscwa.js) **claims**
  "Updated by the community".

### Tampa Bay sources and spot checks

Order is Fajr / Dhuhr / Asr / Maghrib / Isha; J = Jumu'ah. daimun values are as displayed on
`https://daimun.app/?masjid=<id>` (the TMC id is `the-muslim-connection`). "Manual" means no
`timeSync`.

| Masjid (daimun source) | daimun | Masjid's source today | Result |
| --- | --- | --- | --- |
| ISTABA (themasjidapp 7856) | 6:10 / 12:50 / 3:55 / 5:43 / 7:15; J 1:30 | [Widget](https://themasjidapp.org/7856/prayers): same | Match |
| ISONET (themasjidapp 492; Maghrib offset) | 6:15 / 1:00 / 4:15 / 5:40 / 8:00; J 12:50, 2:00 | [Widget](https://themasjidapp.org/492/prayers): Maghrib 5:39, rest same | 1 minute off. Adhan differs more: widget Fajr 5:40, Asr 3:57, Isha 6:56; daimun 5:53, 3:13, 6:41 |
| Al-Qassam (AthanPlus) | 6:10 / 1:00 / 4:00 / 5:44 / 7:30; J 1:15, 2:30 | [Monthly calendar](https://timing.athanplus.com/masjid/widgets/monthly?masjid_id=0aAegzKj&theme=2): same, no Maghrib iqama | Match; Maghrib +10 is not on that calendar (this repo records `sunset`) |
| An-Noor (manual) | 6:00 / 1:05 / 4:00 / 5:43 / 8:00; J 1:00, 1:30, 2:00 | [Site](https://www.wesleychapelmasjid.org/): 6:20 / 1:05 / 4:00 / 5:44 / 8:00; says three Friday congregations | **Fajr 20 minutes early.** Friday times not on the home page; this repo has four from WhatsApp (checked 2026-11-26) |
| TMC (manual) | 6:15 / 1:00 / 4:00 / 5:43 / 7:30; J 12:35, 1:35, 2:50 | [Jummah page](https://tmcflorida.org/jummah-time): khutbah starts 12:35, 1:35, 3:25 | **Third differs.** `tmc.json` also has 14:50 (WhatsApp, 2026-11-26): the masjid's website and group disagree. Daily iqama not checked |
| JSMC (manual) | 6:00 / 1:00 / 4:00 / 5:39 / 7:00; J 1:30 | [Schedule image, Nov 1–30](https://www.jsmctampa.org/prayer-schedule): 6:00 / 1:00 / 4:00 / sunset+5 / 7:00; J 1:30 | Match |
| Pinellas County (MOHID) | 6:05 / 12:35 / 3:30 / 5:42 / 7:30; J 1:00 | [Site](https://www.ispcfl.org/): same | Match |
| ISSB (AthanPlus; Fajr is a manual +20) | 6:13 / 1:00 / 4:15 / 5:45 / 7:30; J 1:30 | [Calendar the site embeds](https://timing.athanplus.com/masjid/widgets/monthly?masjid_id=QL010DAZ&theme=2): 6:13 / 1:00 / 4:15 / none / 7:30; Jumu'ah blank | Four match (Fajr is computed by daimun); Maghrib and J unconfirmed |
| Al-Rahma (AthanPlus) | 6:20 / 1:00 / 4:00 / 5:39 / 7:30; J 2:00 | [Calendar](https://timing.athanplus.com/masjid/widgets/monthly?masjid_id=OA8axrdp&theme=2) (no official page links it today): same dailies; J 2:30 | **J 30 minutes early** |
| St. Petersburg (Mawaqit) | 6:14 / 1:45 / 4:00 / 5:45 / 6:58; J 1:30 | [Mawaqit page](https://mawaqit.net/en/islamic-society-of-saint-petersburg-saint-petersburg): same. [Own site](https://isspmosque.com/) showed no link to it | Matches its feed; not confirmed official |
| Gunn Highway (manual) | 6:00 / 1:00 / 4:00 / 5:44 / 7:00; J 1:45 | [Site](https://www.tampamasjid.org/): 6:14 / 12:33 / 3:30 / 5:49 / 6:58; J 1:45 | **All five daily differ** |
| ISRA (manual) | 6:15 / 1:00 / 4:00 / 5:42 / 7:30; J 1:25 | [Site](https://www.isramasjid.org/): only Fajr and Isha in congregation, no times; J 1:30 | **Shows prayers the site says are not held; J differs** |
| Brandon (manual) | 6:05 / 2:00 / 4:00 / 5:43 / 7:30; J 1:40 | [Site](https://www.brandonmasjid.org/): 6:45 / 2:00 / 5:30 / sunset+10 / 8:30; J 1:40 | Fajr, Asr, Isha differ; site looks pre-clock-change (inferred) |
| Dunedin (manual offsets) | 6:15 / 12:35 / 3:30 / 5:45 / 6:59; J 1:30 | [Site](https://www.dunedinmasjid.org/): J 1:30; no iqama found | J matches; dailies unconfirmed |
| Hernando (manual; hidden, direct link works) | Fajr 5:45, Isha 9:40; J 2:15 | [Site](https://www.springhillmosque.com/): same | Matches a stale site: Fajr iqama precedes the 5:55 adhan |

Not checked against a website: Abu Bakr and Omar (no working official site;
[official-schedule-sources.md](official-schedule-sources.md)), where daimun equals this repo's
WhatsApp-sourced records of 2026-11-26. Abu Bakr's website link on daimun returns Wix "domain not
connected" (404).

### Stale or wrong data

- No expiry: values render whatever their age. The label "Updated" or "Auto-updated … ago" appears
  only within 24 hours of a change (`if(o>24)return null`, main bundle). Older data shows no date.
  Two records were last updated in March and May 2026.
- Hiding is a manual `temporarilyHidden` flag.
- Reports post to `/time-corrections` after a challenge
  ([ReportTimeModal](https://daimun.app/assets/ReportTimeModal-iM6z_rCj.js)); **claim:** anonymous,
  reviewed by masjid admins.
- Coordinates are unreliable for two records: Al-Qassam is about 3.7 miles and TMC about 3.1 miles
  from this repo's Census-matched points, which affects daimun's distance sorting.
- Privacy: the page also posts path and time zone to `/analytics/track`. `/privacy` returns the app
  shell, and the App Store "developer's privacy policy" link points to `https://daimun.netlify.app`.
  I found no policy text.

## 3. More masjids

[decisions.md](decisions.md) scopes the site to "a Tampa Bay masjid link page only" and lists nine
"First masjids". It names no counties and does not close the list, so expanding it, and whether Polk
counts, are owner decisions. A record needs `order`, name, address and a Census-matched `location`;
`website` must resolve and be the masjid's own; daily iqama needs all five from its own channel.

"Add with times" still means re-reading the source on the day of the change. "Listing" means no daily
iqama; Jumu'ah only where noted.

### In daimun, missing here

| Place and address (confirmed unless noted) | Own channel and what it publishes | Recommendation |
| --- | --- | --- |
| Islamic Society of Pinellas County, **7100 142nd Ave N, Largo** (corrected 2026-11-29: the site announces a new location and its “Find address” link goes there; daimun's 9400 67th St N is the old one) | <https://www.ispcfl.org/>: all five iqama, J 1:00 | **Added with times** |
| Jesus Son of Mary Center, 3457 W Kenyon Ave, Tampa | <https://www.jsmctampa.org/prayer-schedule>: November image, all five, J 1:30 | **Add with times.** The image ends 11-30: use a dated period or wait for December |
| ISSB, 4350 N Lockwood Ridge Rd, Sarasota | <https://issb.net/monthly-prayer-times>: four iqama; no Maghrib or J found | **Add listing**; add iqama once the Maghrib wording is confirmed |
| Islamic Center of Gunn Highway, 4119 Gunn Hwy, Suite 27, Tampa (new building under construction at 12859 Olive Jones Rd) | <https://www.tampamasjid.org/>: all five and J 1:45; the gaps are exactly adhan+20 or +15 | **Add listing**; confirm the iqama values are set by the masjid (they may be widget defaults) |
| ISRA, 8527 Richmond St, Gibsonton | <https://www.isramasjid.org/>: Fajr and Isha only, J 1:30, times via WhatsApp | **Add listing with J** |
| Masjid Al Salaam, 1218 New York Ave, Dunedin | <https://www.dunedinmasjid.org/>: J 1:30 | **Add listing with J** |
| Islamic Society of St. Petersburg, **2401 5th St S** (daimun has 2400 6th St S) | <https://isspmosque.com/>: no current iqama found | **Add listing**; ask whether the Mawaqit page is theirs |
| Brandon Masjid, 1006 Victoria St, Brandon | <https://www.brandonmasjid.org/>: times that look stale | **Add listing**; hold all times |
| The Deen Center, 2802 State Rd 60, Valrico | <https://www.thedeencenter.org/support>: fundraising page; first Jumu'ah dated 2024-03-01; no times | **Confirm current prayers**, then listing |
| Islamic Center of New Port Richey (hidden on daimun); 4715 Grand Blvd **unverified** on its site | <https://icnpr.org/salah-calendar/>: calculated widget, khutbah 1:40 (daimun 1:30) | **Confirm address**, then listing with J |
| Masjid Omar Al Mokhtar (hidden), 1307 W North B St, Tampa | <https://www.masjidomaralmokhtar.org/prayer-times>: summer times; ©2024 | **Confirm it is active**, then listing |
| Masjid Al-Khaliq, 1415 N Kingsway Rd, Seffner (**unverified**) | [Linktree](https://linktr.ee/masjidseffner) in its name; its "View Salah Times" link goes to daimun | **Confirm with the masjid.** That link does not make daimun an allowed source under AGENTS.md without an owner decision |
| Masjid Al-Rahma, 9844 Skewlee Rd, Thonotosassa | Only the AthanPlus calendar above; `alrahmamasjid.org`, linked from it, now serves gambling spam (do not link it) | **Confirm the calendar is theirs**, then listing without a website |
| Masjid Al Rahman, 2577 Keystone Rd, Tarpon Springs (**unverified**) | <https://alrahmanmasjid.org/> returned 403; daimun entry last updated 2026-03-20 | **Leave out** until verified |
| Masjid Hamza, 560 Clearwater Largo Rd (**unverified**) | None found | **Leave out** |
| Islamic Center of Hernando County, 6307 Barclay Ave, Spring Hill (hidden; address **unverified**) | <https://www.springhillmosque.com/> ("Masjid Al Amal"): placeholder text, stale times | **Leave out** until confirmed |

### Polk (only if the owner widens scope)

| Place | Evidence | Recommendation |
| --- | --- | --- |
| Islamic Center of Polk County, 1763 Unity Way NW, Winter Haven | <https://icopc.org/> has the address and an adhan/iqama table (values load by script, not read) | Add if Polk is in |
| Islamic Center of Lake Wales, 218 E Orange Ave | [Parent center's page](https://icorlando.org/locations/islamic-center-of-lake-wales/): J 1:30–2:05 | Add if Polk is in |
| Masjid Al-Mutakaber, 1011 State Rd 540 W, Winter Haven | [ISCF page](https://iscf.org/masjid-al-mutakaber/) maps the address; no times found | Listing if Polk is in |
| Masjid Al-Nur, 325 Lyle Pkwy, Bartow | [MasjidBox page](https://masjidbox.com/prayer-times/alnurbartow) with times; no own site checked | Confirm first |
| Islamic Center of Lakeland | Own channel not checked today; see [prayer-times-research.md](prayer-times-research.md) | Leave out until checked |

Sebring (Highlands County) and the Orlando-area records are outside this area.

### Not in daimun

- **TMC Plant City:** TMC's [Jummah page](https://tmcflorida.org/jummah-time) lists 1304 Teakwood
  Dr, Plant City (ZIP printed as 33653; check it), Friday 1:45–2:10. Candidate for a Jumu'ah-only
  record after confirming it is current.
- **Islamic Community of Wesley Chapel** is already in this repo and absent from daimun's list.
- Search results also named an American Islamic Center (Pinellas Park), a Bosnian mosque (Largo)
  and the Islamic Education Center of Tampa (reported closed). I found no official channel:
  **unverified, leave out.** This search was not exhaustive; Manatee, Pasco and Hernando in
  particular may have places neither site lists.

## Limits

- Server code, sync frequency, admin identities, the iOS app's behaviour and vendor permissions are
  unknown. No protected endpoint was requested.
- Spot checks are one day, mostly one page per masjid, and no WhatsApp or social channel was read.
- Candidate addresses were not run through the US Census Geocoder.
- Existence confirmed by a website is not proof of current prayers; ask before listing where marked.
