import type { Masjid } from "./masjid-schema";
import { addDays, type Now } from "./time";

type EidPrayer = NonNullable<Masjid["eid"]>[number];
type RamadanNights = NonNullable<Masjid["ramadan"]>[number];

export interface SpecialPrayers {
  eid: EidPrayer[];
  ramadan: RamadanNights[];
}

/** An Eid prayer is listed from this many days before its date, through the day itself. */
const EID_LISTED_DAYS_BEFORE = 14;

const eidListed = (eid: EidPrayer, today: string) =>
  addDays(eid.date, -EID_LISTED_DAYS_BEFORE) <= today && today <= eid.date;

const ramadanListed = (nights: RamadanNights, today: string) =>
  nights.from <= today && today <= nights.to;

/** The Eid and Ramadan entries listed on today's Tampa date; none before the browser knows the date. */
export function specialPrayersFor(
  masjid: Masjid,
  now: Now | null,
): SpecialPrayers {
  if (!now) return { eid: [], ramadan: [] };
  return {
    eid: (masjid.eid ?? []).filter((e) => eidListed(e, now.date)),
    ramadan: (masjid.ramadan ?? []).filter((r) => ramadanListed(r, now.date)),
  };
}
