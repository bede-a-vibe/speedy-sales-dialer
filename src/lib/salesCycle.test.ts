import { describe, expect, it } from "vitest";
import { averageDays, cycleDays, earliestByKey, melbourneDateKey } from "./salesCycle";

describe("melbourneDateKey", () => {
  it("keeps a plain date", () => {
    expect(melbourneDateKey("2026-11-30")).toBe("2026-11-30");
  });
  it("converts a UTC timestamp to the Melbourne day", () => {
    // 2 Nov 06:04 UTC is 2 Nov 5:04pm AEDT
    expect(melbourneDateKey("2026-11-02T06:04:05.933Z")).toBe("2026-11-02");
    // 30 Nov 14:00 UTC is already 1 Dec in Melbourne
    expect(melbourneDateKey("2026-11-30T14:00:00+00:00")).toBe("2026-12-01");
  });
  it("returns null for empty or bad input", () => {
    expect(melbourneDateKey(null)).toBeNull();
    expect(melbourneDateKey("nope")).toBeNull();
  });
});

describe("cycleDays", () => {
  it("counts ValleyWide booked 2 Nov to signed 30 Nov as 28 days", () => {
    expect(cycleDays("2026-11-02T06:04:05.933Z", "2026-11-30")).toBe(28);
  });
  it("is 0 on the same day", () => {
    expect(cycleDays("2026-10-12T01:00:00Z", "2026-10-12")).toBe(0);
  });
  it("is null when the end is before the start", () => {
    expect(cycleDays("2026-10-28T01:00:00Z", "2026-10-27")).toBeNull();
  });
  it("is null when a date is missing", () => {
    expect(cycleDays(null, "2026-10-27")).toBeNull();
    expect(cycleDays("2026-10-27", null)).toBeNull();
  });
});

describe("averageDays", () => {
  it("ignores nulls and rounds", () => {
    expect(averageDays([28, null, 9, 4])).toBe(14);
  });
  it("is null with nothing to average", () => {
    expect(averageDays([null])).toBeNull();
  });
});

describe("earliestByKey", () => {
  it("keeps the earliest value per key", () => {
    const m = earliestByKey(
      [
        { k: "a", v: "2026-11-05T03:45:00Z" },
        { k: "a", v: "2026-11-02T06:04:05Z" },
        { k: "b", v: "2026-10-01" },
        { k: null, v: "2026-01-01" },
      ],
      (r) => r.k,
      (r) => r.v,
    );
    expect(m.get("a")).toBe("2026-11-02T06:04:05Z");
    expect(m.get("b")).toBe("2026-10-01");
    expect(m.size).toBe(2);
  });
});
