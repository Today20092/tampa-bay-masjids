import { describe, expect, it } from "vitest";
import {
  activeSet,
  clock,
  compareIqama,
  parseAthan,
  parseMasjidApp,
} from "../../scripts/check-drift.mjs";

// Trimmed copies of the two feed shapes: a monthly table and a Next.js page with __NEXT_DATA__.
const row = (cells: string[]) =>
  `<tr>${cells.map((c) => `<td class="regCell"><span>${c}</span></td>`).join("")}</tr>`;
const athan = (month = "2026-11-01") =>
  `<a href="?action=next&date=${month}">Next</a><table>${row(["29", "19", "SUN", "5:54", "6:10", "7:03", "12:19", "1:00", "3:14", "4:00", "5:33", "6:42", "7:30"])}</table>` +
  `<td class="jumuah">1:15 PM</td><td class="jumuah">2:30 PM</td>`;
const masjidApp = (shown: string, iqamas: object) =>
  `<span class="whitespace-nowrap">${shown}</span><script id="__NEXT_DATA__" type="application/json">${JSON.stringify(
    {
      props: { pageProps: { masjid: { iqamas } } },
    },
  )}</script>`;
const day333 = {
  fajr: "6:15 AM",
  dhuhr: "1:00 PM",
  asr: "4:15 PM",
  maghrib: "5:39 PM",
  isha: "8:00 PM",
};

describe("drift check", () => {
  it("converts feed clocks to 24-hour time", () => {
    expect(clock("6:15 AM", "fajr")).toBe("06:15");
    expect(clock("12:05 AM", "fajr")).toBe("00:05");
    expect(clock("1:00", "dhuhr")).toBe("13:00");
    expect(clock("12:19", "dhuhr")).toBe("12:19");
    expect(clock("7:30", "isha")).toBe("19:30");
    expect(clock("soon", "fajr")).toBeNull();
  });

  it("reads the day's iqamah cells and the Jumu‘ah header", () => {
    expect(parseAthan(athan(), "2026-11-29")).toEqual({
      iqama: { fajr: "06:10", dhuhr: "13:00", asr: "16:00", isha: "19:30" },
      jumuah: ["13:15", "14:30"],
    });
  });

  it("refuses an Athan page for another month", () => {
    expect(() => parseAthan(athan("2026-12-01"), "2026-11-29")).toThrow(
      "feed shows 2026-12",
    );
  });

  it("reads the day-of-year iqamas of a themasjidapp page", () => {
    expect(
      parseMasjidApp(masjidApp("November 29", { 333: day333 }), "2026-11-29")
        .iqama,
    ).toEqual({
      fajr: "06:15",
      dhuhr: "13:00",
      asr: "16:15",
      maghrib: "17:39",
      isha: "20:00",
    });
  });

  it("carries a time forward until a later day changes it", () => {
    const days = { 305: day333, 333: { maghrib: "5:43 PM" } };
    expect(
      parseMasjidApp(masjidApp("November 29", days), "2026-11-29").iqama,
    ).toMatchObject({ fajr: "06:15", maghrib: "17:43" });
  });

  it("refuses a page that does not show today's date", () => {
    expect(() =>
      parseMasjidApp(masjidApp("November 28", { 333: day333 }), "2026-11-29"),
    ).toThrow("does not show November 29");
  });

  it("checks a standing block on day 13 after checked but not on day 14", () => {
    const masjid = { iqama: { checked: "2026-11-01", fajr: "06:10" } };
    expect(activeSet(masjid, "iqama", "2026-11-14")).toBe(masjid.iqama);
    expect(activeSet(masjid, "iqama", "2026-11-15")).toBeNull();
  });

  it("compares per prayer and leaves sunset wording and unpublished prayers unchecked", () => {
    const stored = {
      fajr: "06:10",
      dhuhr: "13:00",
      asr: "16:00",
      maghrib: "sunset",
      isha: "19:30",
    };
    const feed = { fajr: "06:10", dhuhr: "13:15", asr: "16:00", isha: "19:30" };
    expect(
      compareIqama(stored, feed).map((r: { status: string }) => r.status),
    ).toEqual(["match", "diff", "match", "unchecked", "match"]);
    // A published prayer with no value is a failure, never a match.
    const missing = compareIqama(
      { ...stored, maghrib: "17:44" },
      { ...feed, maghrib: null },
    );
    expect(missing[3]).toMatchObject({ prayer: "maghrib", status: "fail" });
  });
});
