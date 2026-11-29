// Dependency-free on purpose: scripts/check-drift.mjs and scripts/check-expiry.mjs import this
// file directly on Node 22 with no node_modules, so it must not import anything.

export const TIME_ZONE = "America/New_York";
export const STALE_AFTER_DAYS = 14;
export const MARK_AFTER_DAYS = 7;

const wallClock = new Intl.DateTimeFormat("en-US", {
  timeZone: TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

/** Tampa's calendar date (YYYY-MM-DD) and minutes since its midnight, at an instant */
export function tampaClock(instant: Date): { date: string; minutes: number } {
  const part = Object.fromEntries(
    wallClock.formatToParts(instant).map((p) => [p.type, p.value]),
  );
  return {
    date: `${part.year}-${part.month}-${part.day}`,
    minutes: Number(part.hour) * 60 + Number(part.minute),
  };
}

export const utcDate = (date: string) => new Date(`${date}T00:00:00Z`);

export function addDays(date: string, days: number): string {
  const d = utcDate(date);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

const daysBetween = (from: string, to: string) =>
  Math.round((utcDate(to).getTime() - utcDate(from).getTime()) / 86_400_000);

// Tampa's wall clock at 17:00 UTC is noon or 1 PM, so it differs across a US clock change.
const tampaNoonOffset = (date: string) =>
  tampaClock(new Date(`${date}T17:00:00Z`)).minutes;

/**
 * A time may be shown only if it was checked under 14 days ago and on the current side of the
 * last clock change. Two changes are months apart, so comparing the two ends is enough.
 */
export function isFresh(checked: string, today: string): boolean {
  const age = daysBetween(checked, today);
  return (
    age >= 0 &&
    age < STALE_AFTER_DAYS &&
    tampaNoonOffset(checked) === tampaNoonOffset(today)
  );
}

export const needsDateMarker = (checked: string, today: string) =>
  daysBetween(checked, today) > MARK_AFTER_DAYS;

/**
 * True when Tampa's wall clock changes somewhere in the inclusive span.
 * Changes are months apart, so a 30-day step cannot skip over two of them.
 */
export function spansClockChange(from: string, to: string): boolean {
  const start = tampaNoonOffset(from);
  let cursor = from;
  while (cursor < to) {
    const next = addDays(cursor, Math.min(30, daysBetween(cursor, to)));
    if (tampaNoonOffset(next) !== start) return true;
    cursor = next;
  }
  return false;
}

/** Last date on which a time checked on `checked` may still be shown. */
export function validThrough(checked: string): string {
  let last = checked;
  while (isFresh(checked, addDays(last, 1))) last = addDays(last, 1);
  return last;
}

export type Span = { from: string; to: string };

/**
 * Which set is shown on `date`: the period covering it, otherwise the standing block while
 * `stillShown` holds (by default the 14-day and clock-change rule of `isFresh`). `span` is set
 * only for a period. Pass `stillShown` when the block's end is already known, as published data has.
 */
export function select<T extends { checked: string }>(
  periods: (T & Span)[] | undefined,
  standing: T | undefined,
  date: string,
  stillShown: (block: T, date: string) => boolean = (block, day) =>
    isFresh(block.checked, day),
): { value: T; span?: Span } | undefined {
  const period = periods?.find((p) => p.from <= date && date <= p.to);
  if (period)
    return { value: period, span: { from: period.from, to: period.to } };
  if (standing && stillShown(standing, date)) return { value: standing };
  return undefined;
}
