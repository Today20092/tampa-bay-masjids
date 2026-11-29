// Usage: node scripts/check-drift.mjs [YYYY-MM-DD]
// Compares stored iqama and Jumu‘ah times with the timetable feed each record's own source cites.
// Report only: writes nothing. Exits 1 on a difference or a supported feed that could not be read.
import { readdir, readFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const RECORDS = join(
  dirname(fileURLToPath(import.meta.url)),
  "..",
  "src",
  "data",
  "masjids",
);
const PRAYERS = ["fajr", "dhuhr", "asr", "maghrib", "isha"];
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const WEEKDAYS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
const DAY_MS = 86_400_000;
const FEEDS = new Map([
  ["timing.athanplus.com", parseAthan],
  ["themasjidapp.org", parseMasjidApp],
]);
const tampaToday = new Intl.DateTimeFormat("en-CA", {
  timeZone: "America/New_York",
}).format(new Date());

const utc = (date) => Date.parse(`${date}T00:00:00Z`);
const addDays = (date, days) =>
  new Date(utc(date) + days * DAY_MS).toISOString().slice(0, 10);
const dayOfYear = (date) =>
  (utc(date) - utc(`${date.slice(0, 4)}-01-01`)) / DAY_MS + 1;
const weekday = (date) => WEEKDAYS[new Date(utc(date)).getUTCDay()];
const hostOf = (url) => {
  try {
    return new URL(url).hostname;
  } catch {
    return "";
  }
};

/** A feed time ("6:15 AM", "1:00", "7:30") as 24-hour HH:MM. Without AM/PM, every prayer but Fajr is afternoon. */
export function clock(text, prayer) {
  const match = /^(\d{1,2}):(\d{2})\s*([ap]m)?$/i.exec(String(text).trim());
  if (!match) return null;
  let hour = Number(match[1]);
  const suffix = match[3]?.toLowerCase();
  if (suffix) hour = (hour % 12) + (suffix === "pm" ? 12 : 0);
  else if (prayer !== "fajr" && hour < 12) hour += 12;
  return `${String(hour).padStart(2, "0")}:${match[2]}`;
}

/** timing.athanplus.com monthly table: one row per day, Iqamah in cells 4, 7, 9 and 12; Jumu‘ah in the header. */
export function parseAthan(html, today) {
  const shown = /date=(\d{4}-\d{2})-01/.exec(html)?.[1];
  if (shown !== today.slice(0, 7))
    throw new Error(
      `feed shows ${shown ?? "no month"}, not ${today.slice(0, 7)}`,
    );
  const rows = [...html.matchAll(/<tr>([\s\S]*?)<\/tr>/g)].map(([, row]) =>
    [...row.matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map(([, cell]) =>
      cell.replace(/<[^>]*>/g, "").trim(),
    ),
  );
  const day = rows.find(
    (cells) =>
      cells.length === 13 && cells[0] === String(Number(today.slice(8))),
  );
  if (!day) throw new Error("no table row for this day");
  if (day[2].toUpperCase() !== weekday(today))
    throw new Error(`row for ${today} is ${day[2]}`);
  return {
    iqama: {
      fajr: clock(day[4], "fajr"),
      dhuhr: clock(day[7], "dhuhr"),
      asr: clock(day[9], "asr"),
      isha: clock(day[12], "isha"),
    },
    jumuah: [...html.matchAll(/class="jumuah">([^<]+)</g)].map(([, time]) =>
      clock(time, "dhuhr"),
    ),
  };
}

/** themasjidapp.org prayer page: the public data is the __NEXT_DATA__ JSON, with iqamas keyed by day of year. */
export function parseMasjidApp(html, today) {
  const json =
    /<script id="__NEXT_DATA__" type="application\/json">([\s\S]*?)<\/script>/.exec(
      html,
    )?.[1];
  if (!json) throw new Error("no __NEXT_DATA__ block");
  const shown = `${MONTHS[Number(today.slice(5, 7)) - 1]} ${Number(today.slice(8))}`;
  if (!new RegExp(`>${shown}(?!\\d)`).test(html))
    throw new Error(`page does not show ${shown}`);
  const days = JSON.parse(json).props?.pageProps?.masjid?.iqamas;
  const day = dayOfYear(today);
  if (!days?.[day]) throw new Error(`no iqamas for day ${day}`);
  // A day lists only what changed, so each time carries forward from its last mention.
  const entry = {};
  for (let d = 1; d <= day; d++) Object.assign(entry, days[d]);
  return {
    iqama: Object.fromEntries(
      PRAYERS.map((prayer) => [prayer, clock(entry[prayer], prayer)]),
    ),
  };
}

function judge(prayer, stored, feedValue) {
  if (feedValue === null || feedValue === undefined)
    return {
      prayer,
      status: "fail",
      stored,
      reason: "feed has no value for today",
    };
  return {
    prayer,
    status: feedValue === stored ? "match" : "diff",
    stored,
    feed: feedValue,
  };
}

/** One row per prayer. Sunset wording and prayers the feed does not publish are not compared. */
export function compareIqama(stored, feed) {
  return PRAYERS.flatMap((prayer) => {
    if (!/^\d{1,2}:\d{2}$/.test(stored[prayer]))
      return [
        {
          prayer,
          status: "unchecked",
          stored: stored[prayer],
          reason: "not a clock time",
        },
      ];
    if (!(prayer in feed))
      return [
        {
          prayer,
          status: "unchecked",
          stored: stored[prayer],
          reason: "feed does not publish this prayer",
        },
      ];
    return [judge(prayer, stored[prayer], feed[prayer])];
  });
}

function compareJumuah(stored, feed) {
  const count = Math.max(stored.length, feed.length);
  return Array.from({ length: count }, (_, i) =>
    judge(String(i + 1), stored[i], feed[i]),
  );
}

/** The period covering the date, otherwise the standing block while it is still shown (under 14 days after `checked`). */
export function activeSet(masjid, kind, today) {
  const period = (masjid[`${kind}Periods`] ?? []).find(
    (p) => p.from <= today && today <= p.to,
  );
  if (period) return period;
  // shortcut: ignores the clock-change expiry, so a block can be compared after the site hides it; add that rule when it matters.
  const block = masjid[kind];
  return block && today < addDays(block.checked, 14) ? block : null;
}

async function fetchText(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(30_000) });
  if (!response.ok) throw new Error(`answered ${response.status}`);
  return response.text();
}

async function main(today) {
  const files = (await readdir(RECORDS))
    .filter((file) => file.endsWith(".json"))
    .sort();
  const feeds = new Map();
  const lines = { diff: [], note: [] };
  const counts = { match: 0, diff: 0, unchecked: 0, fail: 0, skip: 0 };
  console.log(
    `Drift check for ${today} (stored times vs the feed each record cites)`,
  );

  for (const file of files) {
    const masjid = JSON.parse(await readFile(join(RECORDS, file), "utf8"));
    const record = `src/data/masjids/${file}`;
    const sets = ["iqama", "jumuah"]
      .map((kind) => [kind, activeSet(masjid, kind, today)])
      .filter(([, set]) => set);
    if (!sets.length) {
      counts.skip++;
      lines.note.push(
        `SKIPPED  ${masjid.name} · no iqama or Jumu‘ah times shown today · ${record}`,
      );
    }
    for (const [kind, set] of sets) {
      const url = set.source?.url ?? "";
      const parse = FEEDS.get(hostOf(url));
      if (!parse) {
        counts.skip++;
        lines.note.push(
          `SKIPPED  ${masjid.name} · ${kind} · no supported feed (${set.source?.label ?? "no source URL"}) · ${record}`,
        );
        continue;
      }
      try {
        if (!feeds.has(url))
          feeds.set(
            url,
            fetchText(url).then((html) => parse(html, today)),
          );
        const feed = await feeds.get(url);
        if (!feed[kind])
          throw new Error(`this page's ${kind} times are not read`);
        const rows =
          kind === "iqama"
            ? compareIqama(set, feed.iqama)
            : compareJumuah(set.times, feed.jumuah);
        for (const row of rows) {
          const name = `${masjid.name} · ${kind} ${row.prayer}`;
          if (row.status === "match") counts.match++;
          else if (row.status === "diff") {
            counts.diff++;
            lines.diff.push(
              `DIFFERENT  ${name} · stored ${row.stored ?? "(none)"} · feed ${row.feed ?? "(none)"} · ${url} · ${record}`,
            );
          } else if (row.status === "fail") {
            counts.fail++;
            lines.note.push(
              `COULD NOT CHECK  ${name} · ${row.reason} · ${url} · ${record}`,
            );
          } else {
            counts.unchecked++;
            lines.note.push(
              `NOT COMPARED  ${name} · stored ${row.stored}: ${row.reason} · ${url} · ${record}`,
            );
          }
        }
      } catch (error) {
        counts.fail++;
        lines.note.push(
          `COULD NOT CHECK  ${masjid.name} · ${kind} · ${error.message} · ${url} · ${record}`,
        );
      }
    }
  }

  for (const line of [...lines.diff, ...lines.note]) console.log(line);
  const couldNot = counts.skip + counts.unchecked + counts.fail;
  console.log(
    `Matched ${counts.match} · Different ${counts.diff} · Could not check ${couldNot} ` +
      `(${counts.skip} skipped, ${counts.unchecked} not compared, ${counts.fail} feed failures)`,
  );
  process.exitCode = counts.diff || counts.fail ? 1 : 0;
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href
) {
  const today = process.argv[2] ?? tampaToday;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(today)) {
    console.error("Usage: node scripts/check-drift.mjs [YYYY-MM-DD]");
    process.exit(2);
  }
  await main(today);
}
