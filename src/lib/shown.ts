import { needsDateMarker } from "./freshness";
import type { Masjid } from "./masjid-schema";
import type { Schedule } from "./schedule";
import { formatDate, formatTime, type Now } from "./time";

export type View = "daily" | "jumuah";

export type Venue = NonNullable<NonNullable<Masjid["jumuah"]>["venue"]>;

/**
 * Which dates a surface's stale marker reads: the times it lists, those plus its
 * next line, or its next line first (the map shows only that line).
 */
export type MarkScope = "times" | "both" | "next";

export interface Shown {
  /** Which confirmed set is shown: daily iqama, Jumu‘ah, or neither (then "Check with the masjid"). */
  times: "daily" | "jumuah" | "unconfirmed";
  checked?: string;
  /** "Dec 7–13 schedule" when the shown times come from a dated period. */
  period?: string;
  next: { line: string; checked?: string } | null;
  /** "From Mon, Dec 7: Asr 3:45 PM" when a dated change is coming in the view. */
  change?: string;
  /** Every upcoming change line, daily first; a card or the masjid page lists them all. */
  changes: string[];
  /** Where Directions goes: the Jumu‘ah venue when Jumu‘ah times are shown. */
  venue?: Venue;
}

const weekdayDate = new Intl.DateTimeFormat("en-US", {
  timeZone: "UTC",
  weekday: "short",
  month: "short",
  day: "numeric",
});

/** "From Mon, Dec 7: Asr 3:45 PM, Isha 7:30 PM", for the times that change. */
function changeLine(schedule: Schedule, kind: "daily" | "jumuah") {
  const { daily, jumuah } = schedule.changes;
  if (kind === "daily" && daily) {
    const day = weekdayDate.format(new Date(`${daily.from}T00:00:00Z`));
    const list = daily.changes.map((c) => `${c.prayer} ${formatTime(c.time)}`);
    return `From ${day}: ${list.join(", ")}`;
  }
  if (kind === "jumuah" && jumuah) {
    const day = weekdayDate.format(new Date(`${jumuah.from}T00:00:00Z`));
    const { venue } = jumuah;
    const at =
      venue === undefined
        ? ""
        : venue === null
          ? " at the masjid"
          : ` at ${venue}`;
    return `From ${day}: Jumu‘ah ${jumuah.times.map(formatTime).join(", ")}${at}`;
  }
  return undefined;
}

/** Every change line a masjid has, daily first. */
function allChanges(schedule: Schedule): string[] {
  return (["daily", "jumuah"] as const).flatMap(
    (kind) => changeLine(schedule, kind) ?? [],
  );
}

/** "Dec 7–13 schedule", or "Nov 30–Dec 6 schedule" across months. */
function periodName(span: { from: string; to: string }): string {
  const start = formatDate(span.from);
  const end = formatDate(span.to);
  if (start === end) return `${start} schedule`;
  const [month, day] = end.split(" ");
  const range = start.startsWith(`${month} `)
    ? `${start}–${day}`
    : `${start}–${end}`;
  return `${range} schedule`;
}

/** The one line under a pinned masjid's name; null when there is nothing to say. */
function nextLine({ next }: Schedule): string | null {
  switch (next.kind) {
    case "prayer":
      return next.time.startsWith("sunset")
        ? `Next: ${next.prayer}, ${formatTime(next.time).toLowerCase()}`
        : `Next: ${next.prayer} ${formatTime(next.time)}`;
    case "tomorrow":
      return `Next: tomorrow, Fajr ${formatTime(next.time)}`;
    case "jumuah":
      return `Next: Jumu‘ah ${formatTime(next.time)}`;
    case "unconfirmed":
      return next.what === "tomorrow"
        ? "Tomorrow’s Fajr: check with the masjid"
        : "Next: Jumu‘ah, check with the masjid";
    case "none":
      return null;
  }
}

/** "Nov 24", "Nov 15 to 25" or "Oct 28 to Nov 3" */
export function checkedRange(dates: string[]): string | null {
  if (!dates.length) return null;
  const sorted = [...dates].sort();
  const first = formatDate(sorted[0]);
  const last = formatDate(sorted[sorted.length - 1]);
  if (first === last) return first;
  const [month, day] = last.split(" ");
  return `${first} to ${first.startsWith(month) ? day : last}`;
}

/** What a masjid shows in a view: Friday view, or a Jumu‘ah-only masjid, shows Jumu‘ah. */
export function shownFor(
  masjid: Masjid,
  schedule: Schedule,
  view: View,
): Shown {
  if (view === "jumuah" || masjid.jumuahOnly) {
    const { jumuah } = schedule;
    return {
      times: jumuah ? "jumuah" : "unconfirmed",
      checked: jumuah?.checked,
      ...(jumuah && schedule.jumuahSpan
        ? { period: periodName(schedule.jumuahSpan) }
        : {}),
      next: null,
      change: changeLine(schedule, "jumuah"),
      changes: allChanges(schedule),
      venue: jumuah?.venue,
    };
  }
  const line = nextLine(schedule);
  return {
    times: schedule.iqama ? "daily" : "unconfirmed",
    checked: schedule.iqama?.checked,
    ...(schedule.iqama && schedule.iqamaSpan
      ? { period: periodName(schedule.iqamaSpan) }
      : {}),
    change: changeLine(schedule, "daily"),
    changes: allChanges(schedule),
    next: line
      ? {
          line,
          checked:
            schedule.next.kind === "jumuah"
              ? schedule.jumuah?.checked
              : schedule.iqama?.checked,
        }
      : null,
  };
}

/**
 * The attention line under a schedule. A dated period names itself
 * ("Dec 7–13 schedule") once its check is old enough to mark. Null until the
 * browser knows the date.
 */
export function markerFor(
  now: Now | null,
  shown: Shown,
  scope: MarkScope,
): string | null {
  if (!now) return null;
  const today = now.date;
  if (shown.period && shown.checked && needsDateMarker(shown.checked, today))
    return shown.period;
  const dates =
    scope === "times"
      ? [shown.checked]
      : scope === "both"
        ? [shown.checked, shown.next?.checked]
        : [shown.next?.checked ?? shown.checked];
  const marked = dateToMark(today, ...dates);
  return marked ? `Checked ${formatDate(marked)}` : null;
}

/** The oldest of the given dates that needs a "Checked" marker, or null. */
export function dateToMark(
  today: string,
  ...dates: (string | undefined)[]
): string | null {
  const old = dates.filter(
    (date): date is string =>
      date !== undefined && needsDateMarker(date, today),
  );
  return old.sort()[0] ?? null;
}
