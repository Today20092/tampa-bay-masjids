# Official website inventory

Reviewed on 2026-11-26 in Tampa. IDs match the files in [the masjid directory](../src/data/masjids/).
This is a list of places to look. Open the source again before proposing any value or advancing
a `checked` date. See the [proposal workflow](grok-schedule-workflow.md).

| Masjid ID | Official site and schedule entry point | What to verify |
| --- | --- | --- |
| `abu-bakr` | No working site confirmed. The [candidate domain](https://www.masjedabubakr.com/) returned 404. | The directory cites a masjid WhatsApp photo. A website-only review cannot refresh it. |
| `al-qassam` | [Islamic Community of Tampa](https://ictampa.org/) links to the [Al-Qassam monthly calendar](https://timing.athanplus.com/masjid/widgets/monthly?masjid_id=0aAegzKj&theme=2). | Verify the site still links to this calendar, the calendar identifies Al-Qassam, and the selected period and iqama columns apply. A daily row only establishes that day's times. |
| `an-noor` | [Masjid An-Noor](https://www.wesleychapelmasjid.org/) and the [Noor Center site](https://wesleychapelmasjid.com/). | The sites describe different numbers of Friday services. Confirm the governing schedule for Ashley Oaks Circle before proposing any Friday times. |
| `daarusalam` | [ISONET](https://www.newtampamasjid.org/) embeds its [prayer display](https://themasjidapp.org/492/prayers) on the [official schedule page](https://www.newtampamasjid.org/prayer-schedule). | Check the embedded schedule in a browser. It has distinct Begins and Iqama columns and distinguishes Friday starts from iqama. A display labelled “today” needs further evidence of any recurring times. |
| `istaba` | [ISTABA](https://istaba.org/) has a [Prayer page](https://istaba.org/prayer/). | The page describes daily congregational prayer and gives the Friday khutbah start. It supplies no daily iqama schedule. |
| `omar` | No standalone site confirmed for the Busch Boulevard location. | The directory cites a masjid WhatsApp photo. The similarly named [Omar Al Mokhtar site](https://www.masjidomaralmokhtar.org/) identifies a different Tampa address. |
| `tmc` | [The Muslim Connection](https://tmcflorida.org/) and its [Jummah Khutbahs page](https://tmcflorida.org/jummah-time). | Use a browser and match the TMC MASJID section to 8080 N 56th Street. It lists khutbah ranges. Check applicability and use the start when the service is confirmed. Daily adhan is insufficient for iqama. |
| `usf-jumuah` | [TMC's Jummah Khutbahs page](https://tmcflorida.org/jummah-time), TMC@USF section. | Match the Marshall Student Center Amphitheatre and confirm the semester or specific Friday. The page includes a semester qualifier. This entry is Jumu‘ah-only. |
| `wesley-chapel` | [Islamic Community of Wesley Chapel](https://icwc.us/) and its [Prayer Times page](https://icwc.us/prayer-times/). | The page displayed a dated widget with separate Azaan and Iqama columns. Verify its date, location, and effective period. This is the Masjid Ibrahim entry. |
| `ispc` | [Islamic Society of Pinellas County](https://www.ispcfl.org/); open the next-prayer card for the full table. | Its “Find address” link goes to 7100 142nd Ave N, Largo; older listings show the 67th St site. Maghrib is shown as a clock time that moves daily. |
| `jsmc` | [JSMC Prayer Schedule](https://www.jsmctampa.org/prayer-schedule), a monthly image. | Read the month and date range on the image. Add each month as a dated period. |
| `issb` | [ISSB monthly prayer times](https://issb.net/monthly-prayer-times). | On 2026-11-29 no Maghrib iqama or Friday time was found. |
| `gunn-highway` | [Islamic Center of Gunn Highway](https://www.tampamasjid.org/) home page. | Daily iqama appears as a fixed offset from adhan that moves daily; confirm how to record it. |
| `isra` | [ISRA Masjid](https://www.isramasjid.org/) home page. | Only Fajr and Isha are held daily; times go out by WhatsApp. |
| `al-salaam-dunedin` | [Al-Salam Mosque](https://www.dunedinmasjid.org/) home page. | The five daily values shown are adhan times; only Jumu‘ah is usable. |
| `al-sunnah-st-pete` | [Islamic Society of St. Petersburg](https://isspmosque.com/). | The iqama list was out of date on 2026-11-29. A Mawaqit page is not confirmed as theirs. |
| `brandon` | [Brandon Masjid](https://www.brandonmasjid.org/). | Its times looked older than the clock change on 2026-11-29. |

## Drift check

`node scripts/check-drift.mjs [YYYY-MM-DD]` reads each record's shown iqama and Jumu‘ah times and compares them with the timetable its own source cites, when that source is on `timing.athanplus.com` or `themasjidapp.org`. It fetches each page once, reads only the day in question, and never writes a file. A difference, a page that cannot be read, or a feed without a value for a published prayer exits 1; Maghrib stored as `sunset` wording, and any record whose source is not on those hosts, is listed as not compared or skipped rather than passed. A feed value is a lead to recheck by hand, not a confirmed time.
