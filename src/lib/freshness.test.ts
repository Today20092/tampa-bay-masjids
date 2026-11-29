import { describe, expect, it } from "vitest";
import {
  isFresh,
  needsDateMarker,
  select,
  spansClockChange,
  validThrough,
} from "./freshness";

describe("select", () => {
  const standing = { checked: "2026-11-01", time: "standing" };
  const period = {
    from: "2026-11-10",
    to: "2026-11-20",
    checked: "2026-11-05",
    time: "period",
  };

  it("shows the standing block on day 13 after checked but not on day 14", () => {
    expect(select(undefined, standing, "2026-11-14")?.value).toBe(standing);
    expect(select(undefined, standing, "2026-11-15")).toBeUndefined();
  });

  it("stops a standing block at a clock change inside its 14 days", () => {
    // Seven days after the check, but the autumn change falls between them.
    expect(select(undefined, { checked: "2026-10-25" }, "2026-11-01")).toBe(
      undefined,
    );
  });

  it("shows a period over a stale standing block, with its span", () => {
    expect(select([period], standing, "2026-11-12")).toEqual({
      value: period,
      span: { from: "2026-11-10", to: "2026-11-20" },
    });
    expect(select([period], standing, "2026-11-21")).toBeUndefined();
  });

  it("uses a caller's stillShown rule in place of the freshness rule", () => {
    const published = { checked: "2026-11-01", validThrough: "2026-11-30" };
    const stillShown = (block: typeof published, day: string) =>
      day <= block.validThrough;
    expect(select(undefined, published, "2026-11-20", stillShown)?.value).toBe(
      published,
    );
  });
});

describe("freshness", () => {
  it("expires on the 14th day", () => {
    expect(isFresh("2026-11-10", "2026-11-23")).toBe(true);
    expect(isFresh("2026-11-10", "2026-11-24")).toBe(false);
  });

  it("marks times older than 7 days", () => {
    expect(needsDateMarker("2026-11-10", "2026-11-17")).toBe(false);
    expect(needsDateMarker("2026-11-10", "2026-11-18")).toBe(true);
  });

  it("never trusts a check dated after today", () => {
    expect(isFresh("2026-11-27", "2026-11-26")).toBe(false);
  });

  it("expires at the autumn clock change", () => {
    expect(isFresh("2026-10-31", "2026-10-31")).toBe(true);
    expect(isFresh("2026-10-31", "2026-11-01")).toBe(false);
    // A check made on the day of the change counts as after it.
    expect(isFresh("2026-11-01", "2026-11-02")).toBe(true);
  });

  it("expires at the spring clock change", () => {
    expect(isFresh("2027-03-13", "2027-03-14")).toBe(false);
    expect(isFresh("2027-03-14", "2027-03-15")).toBe(true);
  });

  it("states the last day a time may be shown", () => {
    expect(validThrough("2026-11-10")).toBe("2026-11-23");
    expect(validThrough("2026-10-25")).toBe("2026-10-31");
  });

  it("sees a clock change inside a span, including one that ends on the same offset", () => {
    expect(spansClockChange("2026-10-25", "2026-11-07")).toBe(true);
    expect(spansClockChange("2026-11-01", "2026-11-20")).toBe(false);
    expect(spansClockChange("2027-03-01", "2027-03-20")).toBe(true);
    expect(spansClockChange("2027-03-14", "2027-04-14")).toBe(false);
    // October and the following April are both on daylight time, with two changes between them.
    expect(spansClockChange("2026-10-01", "2027-04-01")).toBe(true);
  });
});
