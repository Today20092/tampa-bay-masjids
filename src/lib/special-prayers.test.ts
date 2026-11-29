import { describe, expect, it } from "vitest";
import { masjidSchema } from "./masjid-schema";
import { specialPrayersFor } from "./special-prayers";
import { makeNow } from "./time";

const source = { label: "Website" };
const base = { order: 1, name: "A", address: "1 A Road" };
const parse = (extra: object) => masjidSchema.safeParse({ ...base, ...extra });
const eid = (over: object = {}) => ({
  eid: "fitr",
  date: "2026-12-20",
  times: ["07:00"],
  source,
  checked: "2026-11-26",
  ...over,
});
const ramadan = (over: object = {}) => ({
  from: "2026-12-01",
  to: "2026-12-20",
  taraweeh: "20:00",
  source,
  checked: "2026-11-26",
  ...over,
});

describe("special prayer schema limits", () => {
  it("accepts an Eid prayer and Ramadan nights", () => {
    expect(parse({ eid: [eid()], ramadan: [ramadan()] }).success).toBe(true);
  });

  it("rejects two Eid prayers on one date", () => {
    expect(parse({ eid: [eid(), eid({ eid: "adha" })] }).success).toBe(false);
  });

  it("rejects Eid times out of order", () => {
    expect(parse({ eid: [eid({ times: ["13:00", "07:00"] })] }).success).toBe(
      false,
    );
  });

  it("rejects an Eid date more than 62 days after it was checked", () => {
    expect(parse({ eid: [eid({ date: "2027-01-27" })] }).success).toBe(true);
    expect(parse({ eid: [eid({ date: "2027-01-28" })] }).success).toBe(false);
  });

  it("rejects Ramadan nights with neither taraweeh nor qiyam", () => {
    expect(parse({ ramadan: [ramadan({ taraweeh: undefined })] }).success).toBe(
      false,
    );
  });

  it("rejects overlapping Ramadan periods", () => {
    const overlapping = [
      ramadan(),
      ramadan({ from: "2026-12-05", to: "2026-12-10" }),
    ];
    expect(parse({ ramadan: overlapping }).success).toBe(false);
  });

  it("rejects a Ramadan period that spans a US clock change", () => {
    const spanning = ramadan({
      checked: "2026-10-20",
      from: "2026-10-25",
      to: "2026-11-07",
    });
    expect(parse({ ramadan: [spanning] }).success).toBe(false);
  });

  it("rejects special prayers for a coming-soon masjid", () => {
    expect(parse({ comingSoon: true, eid: [eid()] }).success).toBe(false);
  });
});

const masjid = (extra: object) => ({
  id: "a",
  ...masjidSchema.parse({ ...base, ...extra }),
});
const eidListed = (m: ReturnType<typeof masjid>, date: string) =>
  specialPrayersFor(m, makeNow(date, 0)).eid.length > 0;
const ramadanListed = (m: ReturnType<typeof masjid>, date: string) =>
  specialPrayersFor(m, makeNow(date, 0)).ramadan.length > 0;

describe("special prayer expiry", () => {
  const eids = masjid({ eid: [eid()] });
  const nights = masjid({ ramadan: [ramadan()] });

  it("lists an Eid prayer from 14 days before its date through the day", () => {
    expect(eidListed(eids, "2026-12-05")).toBe(false);
    expect(eidListed(eids, "2026-12-06")).toBe(true);
    expect(eidListed(eids, "2026-12-20")).toBe(true);
    expect(eidListed(eids, "2026-12-21")).toBe(false);
  });

  it("lists Ramadan nights only from the first to the last night", () => {
    expect(ramadanListed(nights, "2026-11-30")).toBe(false);
    expect(ramadanListed(nights, "2026-12-01")).toBe(true);
    expect(ramadanListed(nights, "2026-12-20")).toBe(true);
    expect(ramadanListed(nights, "2026-12-21")).toBe(false);
  });

  it("lists nothing before the browser knows the date", () => {
    expect(specialPrayersFor(eids, null)).toEqual({ eid: [], ramadan: [] });
  });
});
