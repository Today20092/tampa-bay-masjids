import { describe, expect, it } from "vitest";
import type { Masjid } from "./masjid-schema";
import { scheduleFor } from "./schedule";
import { checkedRange, dateToMark, markerFor, shownFor } from "./shown";
import { makeNow, toMinutes } from "./time";

const source = { label: "Masjid website" };
const base: Masjid = {
  id: "sample",
  order: 1,
  name: "Sample",
  address: "1 Sample Road",
  aliases: [],
  jumuahOnly: false,
};
const iqama = {
  fajr: "06:10",
  dhuhr: "13:30",
  asr: "16:15",
  maghrib: "17:45",
  isha: "19:30",
  source,
  checked: "2026-11-24",
};
const jumuah = {
  times: ["13:15", "14:30"],
  source,
  checked: "2026-11-18",
};

// 2026-11-27 is a Friday; 2026-11-18 is fresh but older than a week.
const friday = (t: string) => makeNow("2026-11-27", toMinutes(t));
const thursday = (t: string) => makeNow("2026-11-26", toMinutes(t));

describe("shownFor", () => {
  it("shows an unconfirmed daily view with the confirmed Jumu‘ah as next", () => {
    const masjid = { ...base, jumuah };
    const shown = shownFor(
      masjid,
      scheduleFor(masjid, friday("12:00")),
      "daily",
    );
    expect(shown).toEqual({
      times: "unconfirmed",
      checked: undefined,
      changes: [],
      next: { line: "Next: Jumu‘ah 1:15", checked: "2026-11-18" },
    });
  });

  it("shows Jumu‘ah in a Jumu‘ah-only masjid's daily view", () => {
    const masjid = { ...base, jumuahOnly: true, jumuah };
    const shown = shownFor(
      masjid,
      scheduleFor(masjid, thursday("10:00")),
      "daily",
    );
    expect(shown).toEqual({
      times: "jumuah",
      checked: "2026-11-18",
      changes: [],
      next: null,
    });
  });

  it("has no next line in the Friday view", () => {
    const masjid = { ...base, iqama, jumuah };
    const shown = shownFor(
      masjid,
      scheduleFor(masjid, friday("12:00")),
      "jumuah",
    );
    expect(shown.times).toBe("jumuah");
    expect(shown.next).toBeNull();
  });

  it("shows the daily times and the next prayer's checked date", () => {
    const masjid = { ...base, iqama };
    const shown = shownFor(
      masjid,
      scheduleFor(masjid, thursday("14:10")),
      "daily",
    );
    expect(shown).toEqual({
      times: "daily",
      checked: "2026-11-24",
      changes: [],
      next: { line: "Next: Asr 4:15", checked: "2026-11-24" },
    });
  });
});

describe("dated period marker", () => {
  const periodMasjid: Masjid = {
    ...base,
    iqama,
    iqamaPeriods: [
      {
        from: "2026-12-07",
        to: "2026-12-13",
        ...iqama,
        fajr: "06:20",
        checked: "2026-11-27",
      },
      {
        from: "2026-11-30",
        to: "2026-12-06",
        ...iqama,
        checked: "2026-11-27",
      },
    ],
  };

  it("names the period once its check is old enough to mark", () => {
    const shown = shownFor(
      periodMasjid,
      scheduleFor(periodMasjid, makeNow("2026-12-07", toMinutes("12:00"))),
      "daily",
    );
    expect(shown.period).toBe("Dec 7–13 schedule");
    expect(
      markerFor(makeNow("2026-12-07", toMinutes("12:00")), shown, "times"),
    ).toBe("Dec 7–13 schedule");
    expect(
      markerFor(makeNow("2026-11-30", toMinutes("12:00")), shown, "times"),
    ).toBeNull();
  });

  it("names a period that crosses a month", () => {
    const shown = shownFor(
      periodMasjid,
      scheduleFor(periodMasjid, makeNow("2026-12-01", toMinutes("12:00"))),
      "daily",
    );
    expect(shown.period).toBe("Nov 30–Dec 6 schedule");
  });
});

describe("Jumu‘ah change lines and venue", () => {
  const hall = { name: "Hall", address: "2 Hall St" };
  // Starts Monday, inside the week's change window from Friday.
  const jumuahPeriod = (venue?: typeof hall) => ({
    from: "2026-11-30",
    to: "2026-12-06",
    times: jumuah.times,
    source,
    checked: "2026-11-27",
    ...(venue && { venue }),
  });

  it("names a Jumu‘ah venue that changes for the coming week", () => {
    const masjid: Masjid = {
      ...base,
      jumuah,
      jumuahPeriods: [jumuahPeriod(hall)],
    };
    const shown = shownFor(
      masjid,
      scheduleFor(masjid, friday("12:00")),
      "jumuah",
    );
    expect(shown.change).toBe("From Mon, Nov 30: Jumu‘ah 1:15, 2:30 at Hall");
  });

  it("says the Jumu‘ah moves back to the masjid when its venue ends", () => {
    const masjid: Masjid = {
      ...base,
      jumuah: { ...jumuah, venue: hall },
      jumuahPeriods: [jumuahPeriod()],
    };
    const shown = shownFor(
      masjid,
      scheduleFor(masjid, friday("12:00")),
      "jumuah",
    );
    expect(shown.change).toBe(
      "From Mon, Nov 30: Jumu‘ah 1:15, 2:30 at the masjid",
    );
  });

  it("has no change line when the coming week's times and venue match", () => {
    const masjid: Masjid = {
      ...base,
      jumuah: { ...jumuah, venue: hall },
      jumuahPeriods: [jumuahPeriod(hall)],
    };
    const shown = shownFor(
      masjid,
      scheduleFor(masjid, friday("12:00")),
      "jumuah",
    );
    expect(shown.change).toBeUndefined();
    expect(shown.changes).toEqual([]);
  });

  it("gives Directions the Jumu‘ah venue only while Jumu‘ah times are shown", () => {
    const masjid: Masjid = { ...base, jumuah: { ...jumuah, venue: hall } };
    const schedule = scheduleFor(masjid, friday("12:00"));
    expect(shownFor(masjid, schedule, "jumuah").venue).toEqual(hall);
    expect(shownFor(masjid, schedule, "daily").venue).toBeUndefined();
  });

  it("lists every upcoming change, daily first", () => {
    const masjid: Masjid = {
      ...base,
      iqama,
      iqamaPeriods: [
        {
          ...iqama,
          from: "2026-12-01",
          to: "2026-12-07",
          fajr: "06:20",
          checked: "2026-11-27",
        },
      ],
      jumuah,
      jumuahPeriods: [jumuahPeriod(hall)],
    };
    const shown = shownFor(
      masjid,
      scheduleFor(masjid, friday("12:00")),
      "daily",
    );
    expect(shown.changes).toEqual([
      "From Tue, Dec 1: Fajr 6:20",
      "From Mon, Nov 30: Jumu‘ah 1:15, 2:30 at Hall",
    ]);
  });
});

describe("markerFor", () => {
  it("reads the times, both dates, or the next line first, by scope", () => {
    const masjid: Masjid = {
      ...base,
      iqama: { ...iqama, checked: "2026-11-18" },
      jumuah: { ...jumuah, checked: "2026-11-25" },
    };
    const now = friday("12:00");
    const shown = shownFor(masjid, scheduleFor(masjid, now), "daily");
    // The next line is Jumu‘ah, checked recently, so only the older iqama date marks.
    expect(shown.next?.checked).toBe("2026-11-25");
    expect(markerFor(now, shown, "times")).toBe("Checked Nov 18");
    expect(markerFor(now, shown, "both")).toBe("Checked Nov 18");
    expect(markerFor(now, shown, "next")).toBeNull();
  });

  it("shows nothing until the browser knows the date", () => {
    const shown = shownFor(base, scheduleFor(base, null), "daily");
    expect(markerFor(null, shown, "both")).toBeNull();
  });
});

describe("dateToMark", () => {
  it("returns the oldest date that needs a marker", () => {
    expect(
      dateToMark("2026-11-27", "2026-11-22", "2026-11-18", undefined),
    ).toBe("2026-11-18");
  });

  it("returns null when every date is recent enough", () => {
    expect(dateToMark("2026-11-27", "2026-11-25", undefined)).toBeNull();
  });
});

describe("checkedRange", () => {
  it("formats one date, a range in one month, and a range across months", () => {
    expect(checkedRange(["2026-11-18"])).toBe("Nov 18");
    expect(checkedRange(["2026-11-18", "2026-11-03"])).toBe("Nov 3 to 18");
    expect(checkedRange(["2026-11-03", "2026-10-28"])).toBe("Oct 28 to Nov 3");
    expect(checkedRange([])).toBeNull();
  });
});
