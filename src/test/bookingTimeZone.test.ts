import { describe, expect, it } from "vitest";
import { zonedWallTimeToDate } from "@/lib/bookingTimeZone";

describe("zonedWallTimeToDate", () => {
  it("reads a summer time in Brisbane (no daylight saving, UTC+10)", () => {
    expect(zonedWallTimeToDate("Australia/Brisbane", 2026, 12, 3, 14, 0).toISOString()).toBe("2026-12-03T04:00:00.000Z");
  });

  it("reads the same clock time in Melbourne an hour earlier in summer (UTC+11)", () => {
    expect(zonedWallTimeToDate("Australia/Melbourne", 2026, 12, 3, 14, 0).toISOString()).toBe("2026-12-03T03:00:00.000Z");
  });

  it("reads Melbourne in winter at UTC+10", () => {
    expect(zonedWallTimeToDate("Australia/Melbourne", 2026, 7, 1, 9, 30).toISOString()).toBe("2026-06-30T23:30:00.000Z");
  });

  it("handles half-hour zones and Perth", () => {
    expect(zonedWallTimeToDate("Australia/Adelaide", 2026, 12, 3, 14, 0).toISOString()).toBe("2026-12-03T03:30:00.000Z");
    expect(zonedWallTimeToDate("Australia/Darwin", 2026, 12, 3, 14, 0).toISOString()).toBe("2026-12-03T04:30:00.000Z");
    expect(zonedWallTimeToDate("Australia/Perth", 2026, 12, 3, 14, 0).toISOString()).toBe("2026-12-03T06:00:00.000Z");
  });

  it("is right on the day daylight saving starts in Melbourne (4 Oct 2026)", () => {
    expect(zonedWallTimeToDate("Australia/Melbourne", 2026, 10, 4, 1, 30).toISOString()).toBe("2026-10-03T15:30:00.000Z");
    expect(zonedWallTimeToDate("Australia/Melbourne", 2026, 10, 4, 10, 0).toISOString()).toBe("2026-10-03T23:00:00.000Z");
  });
});
