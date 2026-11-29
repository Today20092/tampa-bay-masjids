/**
 * The What's new page. Add one entry per change a visitor would notice, dated the day it ships
 * (America/New_York). Entries sharing a date show together, in the order written here.
 * Say what changed for the visitor; leave out times, personal names and code terms.
 */
export interface Change {
  date: `${number}-${number}-${number}`;
  /** `masjid` covers a masjid's listing: new times, venue, links or details. */
  kind: "new" | "improved" | "fixed" | "masjid";
  text: string;
}

export const CHANGES: Change[] = [
  {
    date: "2026-11-29",
    kind: "improved",
    text: "Directions stands out: Pin, Website, Full page and Share are now quieter, so they no longer compete with it.",
  },
  {
    date: "2026-11-29",
    kind: "improved",
    text: "Calmer colors: green marks the next prayer, your selection and links.",
  },
  {
    date: "2026-11-29",
    kind: "new",
    text: "See a week ahead when a masjid’s dated prayer times are about to change.",
  },
  {
    date: "2026-11-29",
    kind: "new",
    text: "Each masjid has its own page with its confirmed times, address and directions.",
  },
  {
    date: "2026-11-29",
    kind: "new",
    text: "A masjid can show a short note, such as which prayers it holds. ISRA is the first.",
  },
  {
    date: "2026-11-29",
    kind: "masjid",
    text: "Added eight places: ISPC in Largo, JSMC, Gunn Highway, ISRA in Gibsonton, Brandon Masjid, ISSB in Sarasota, Al-Salaam in Dunedin and Al-Sunnah in St. Petersburg.",
  },
  {
    date: "2026-11-29",
    kind: "masjid",
    text: "ISTABA: Maghrib iqama is ten minutes after sunset.",
  },
  {
    date: "2026-11-29",
    kind: "new",
    text: "This What’s new page, linked from a tidier footer.",
  },
  {
    date: "2026-11-29",
    kind: "improved",
    text: "Nearest remembers your location in this browser until you turn it off.",
  },
  {
    date: "2026-11-27",
    kind: "new",
    text: "You can install the site on your phone and open it like an app.",
  },
  {
    date: "2026-11-27",
    kind: "new",
    text: "Times that a masjid sets for certain dates now switch on their own.",
  },
  {
    date: "2026-11-27",
    kind: "improved",
    text: "New colors: paper and ink in light mode, night and gold in dark mode.",
  },
  {
    date: "2026-11-27",
    kind: "improved",
    text: "Directions and Pin are easier to reach on phones and pinned masjids.",
  },
  {
    date: "2026-11-27",
    kind: "fixed",
    text: "Friday directions go to where Jumu‘ah is held, and open as a route preview.",
  },
  {
    date: "2026-11-27",
    kind: "fixed",
    text: "Buttons and rows no longer jump when you tap them.",
  },
  {
    date: "2026-11-27",
    kind: "masjid",
    text: "Al-Qassam: added the iqama schedule for December 2026.",
  },
  {
    date: "2026-11-26",
    kind: "new",
    text: "Tampa Bay Masjids is live, with confirmed prayer times and directions.",
  },
  {
    date: "2026-11-26",
    kind: "new",
    text: "Find masjids on a map, or sort them by nearest.",
  },
  {
    date: "2026-11-26",
    kind: "new",
    text: "A sun panel shows the next prayer and how long until it starts.",
  },
  {
    date: "2026-11-26",
    kind: "new",
    text: "Share the site, or a link that opens one masjid.",
  },
  {
    date: "2026-11-26",
    kind: "new",
    text: "Dark mode, with a theme switch at the bottom of the page.",
  },
  {
    date: "2026-11-26",
    kind: "improved",
    text: "Jumu‘ah times say whether they are khutbah or iqama, when the masjid says.",
  },
  {
    date: "2026-11-26",
    kind: "masjid",
    text: "Added daily iqama times for Al-Qassam and An-Noor.",
  },
];
