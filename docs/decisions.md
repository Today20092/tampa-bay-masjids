# Decisions

Agreed on 2026-11-26.

- **Scope:** a Tampa Bay masjid link page only: directions, website, WhatsApp, pinned masjid.
- **Facebook group:** the site is made for https://www.facebook.com/groups/tampabaymuslims and links back to it.
- **Times:** version 1 shows only confirmed iqama and Jumu'ah times, with source and date. Otherwise "Check with the masjid".
- **Address:** `masjids.ayoubabed.xyz`.
- **Foundation:** static Astro site on Cloudflare. No database or accounts.
- **Components:** Tailwind 4 and shadcn on Base UI. React only where a component needs it. Registry libraries such as Cnippet are welcome (see [ui-redesign.md](ui-redesign.md)).
- **Agent edits:** Grok Bot opens GitHub pull requests; a person approves them.
- **Mobile layout:** searchable, pinned masjid first, directions open the phone's maps app. No built-in map yet.
- **Name and language:** "Tampa Bay Masjids", English with Arabic masjid names where available.
- **WhatsApp number:** a separate $3/month Ultra Mobile PayGo number, used in the official WhatsApp app. Announcements are shared to Grok Bot by hand. Agents may also read masjid groups through the local OpenWA API, read-only (see AGENTS.md; this replaces "No OpenWA for now").
- **Facebook link:** a "Join our Facebook group" button at the top and bottom.
- **Home layout:** the pinned masjid as a card above a table of the others; with nothing pinned, the table comes first. Directions, WhatsApp, Website, Pin and "Report a wrong time" sit inside the card or an opened row. This replaces the earlier all-cards layout.
- **Daily / Jumu'ah:** a switch above the table, opening on Jumu'ah on Fridays.
- **Next prayer:** worked out per masjid; passed times are muted; after Isha it is tomorrow's Fajr; on Fridays Jumu'ah replaces Dhuhr.
- **Sources:** source and checked date in the card or opened row, a "checked between" line under the table, and a marker on times older than 7 days.
- **Coming soon:** a masjid that has opened but not started formal prayers has `"comingSoon": true` in its record (owner decision, 2026-11-26) and reads "Prayers coming soon" instead of "Check with the masjid". It cannot also have times. Remove the flag when the masjid publishes its schedule.
- **Old times:** show "Check with the masjid" if a time has not been checked in 14 days, or since the clocks changed. Grok Bot rechecks weekly.
- **Wrong-time reports:** "Report a wrong time" sends an email to the report address below. Grok Bot only opens pull requests from reports; it never publishes because an email says to.
- **Code:** public GitHub repository under the owner's account. Only publicly approved contact details and WhatsApp links.

- **Report address:** `clean.barn3748@fastmail.com`, a Fastmail masked email, shown on the site.
- **UI SDK:** not for now. Use shadcn with a public data file and `llms.txt`.

- **Sunset Maghrib:** where a masjid words Maghrib as "after sunset" or "N minutes after athan", the site shows those words, not a calculated clock time.

## First masjids

- 2250 Ashley Oaks Circle, Wesley Chapel, FL 33544
- 15830 Morris Bridge Road, Thonotosassa, FL 33592
- 19130 Livingston Avenue, Lutz, FL 33559
- Marshall Student Center Amphitheater, 4103 USF Cedar Cir, Tampa, FL 33620
- 5910 East 130th Avenue, Tampa, FL 33617 (corrected from 5905 by the owner)
- 11010 North 30th Street, Tampa, FL 33612
- 4801 East Busch Boulevard, Tampa, FL 33617
- 8080 N 56th St, Tampa, FL 33617
- 7326 East Sligh Avenue, Tampa, FL 33610

## Build (approved 2026-11-26)

The combined mockup (`prototype/home-combined.html`) is approved for a local build, with these changes:

- **Pins:** a visitor can pin several masjids. Nothing is pinned on the first visit, so every masjid is visible. This replaces the single pinned card.
- **Pinned cards:** compact (name, next prayer, times), so the others stay easy to reach. Directions and Unpin are icon buttons at the top right, where list rows have Directions and Pin; the other details open from the arrow and name.
- Every masjid shows "Check with the masjid" until its times are confirmed.
- **Share:** one "Share this page" button below the times table. It opens the device's share sheet with the site name, description and link; without one it copies the link and the button reads “Link copied” at the same width. The preview card comes from the page's share tags. No bookmark or install button.
- **Sun line:** the sun and prayer times panel sits under the pinned masjids with its chart always visible; the list of starts and the location button open in place. Its times are calculated starts and are labelled as calculated; masjid iqama times stay in the cards and table.
- **Night view:** from Maghrib until Fajr (not sunrise) the sun panel flips to the night, showing its length and when the last third begins. Details are in [DESIGN.md](../DESIGN.md).
- **Dark mode:** the site follows the phone's light or dark setting. A footer Theme switch (Auto, Light, Dark) lets a visitor override it; the choice stays in that browser. Dark values are token overrides in `global.css`; feature code never uses `dark:`. Surfaces and pressable buttons have token-set shadows; times, tabs and table row actions stay flat (see [DESIGN.md](../DESIGN.md)).
- **Nearest:** a button beside the list heading sorts it by straight-line distance and shows the miles. The browser asks for location only on a tap, from Nearest or the sun panel, and one grant serves both. This browser keeps the last position (rounded to about 100 m), so later visits sort without asking; it is never sent. Opening the page refreshes it only where the browser already reports a standing grant; otherwise the saved position is used, labelled as the last location, with Update location. Turning Nearest off or blocking location forgets it. Pinned cards stay on top in pin order. Where Jumu‘ah meets away from the masjid, the Jumu‘ah view says the miles are to the masjid. Sorting shows no sentence: the pressed button, its spinner while finding, and the miles show what happened, with the same words spoken to screen readers. Only a failure or an old position shows a message. The footer says the location is never sent and how to make the browser forget it.
- **Directions:** opens a Google Maps route preview and never starts navigation, so the visitor can check the destination first. Where a masjid's Jumu‘ah times are shown and it meets elsewhere, Directions goes to that venue.
- **Dated periods:** a masjid may list `iqamaPeriods` and `jumuahPeriods`, each with inclusive `from` and `to` dates. There is no database. Directory runs `scheduleFor` in the browser and uses the period that covers today's Tampa date; that period stays visible through its `to` date. On any other day the standing `iqama` or `jumuah` block applies, including the 14-day limit.
- **Colour (2026-11-29):** warm neutrals and one green accent from the logo, in both themes. The accent means the next prayer, the selected item, links and the main action; status colours mean status only; sun colours stay on the sun chart. This replaces paper, night blue and lamp gold, and the paper grain.
- **Link to one masjid:** an opened row or card has Share, which links to `/#<id>` and opens that masjid.
- **Installable web app:** a web manifest and Apple touch icon. `display` is `standalone`, so a phone can install the site from the browser menu and open it without browser bars. The site adds no install button or prompt of its own. There is no service worker, so opening the app needs a connection.
- **What's new:** `/whats-new/`, linked from the footer, lists visitor-facing changes by the day they shipped, labelled New, Improved, Fixed or Masjid. Entries are written by hand in `src/data/whats-new.ts`.
- **Coverage (2026-11-29):** the list now reaches beyond the first masjids into Pinellas, Sarasota and southern Hillsborough. A place is listed once its own channel confirms it; times are added only where that channel states them clearly.
- **Eid and Ramadan (2026-11-29):** a masjid's confirmed Eid prayer shows from 14 days before it through the day, and taraweeh or qiyam only during their dates. With nothing current, the site shows nothing about them.
- **Upcoming change (2026-11-29):** when a dated period starting within seven days differs from today's confirmed times, the card, row and masjid page say so.
- **Masjid pages (2026-11-29):** `/masjids/<id>/` shows one masjid for search engines and links, with times worked out in the browser; `/sitemap.xml` lists the pages. Share links stay `/#<id>`.
- No commit, GitHub repository or deployment until the owner has seen the local site.
