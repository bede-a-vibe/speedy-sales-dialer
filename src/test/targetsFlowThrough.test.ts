import { describe, expect, it } from "vitest";
import { RAMP, SS_HOURS, flowBand } from "@/lib/kpiStandards";
import { DEFAULT_CONFIG, buildFromHours, targetsFor, type TeamTargetsConfig } from "@/lib/teamTargets";

// Bede, 2 Dec 2026: set productive hours a day and everything else is built
// from it and the rates that are set. Dials and sets a day can't be typed.
describe("targets are built from productive hours", () => {
  it("the standard is 7 productive hours a day", () => {
    expect(SS_HOURS).toBe(7);
    expect(RAMP.at(-1)!.hoursPerDay).toBe(7);
  });

  it("a ramp band's dials and sets follow its hours and per-hour rates, ignoring stored values", () => {
    const band = flowBand({ ...RAMP.at(-1)!, hoursPerDay: 6, dialsPerHour: 50, booksPerHour: 0.5, dialsPerDay: 999, setsPerDay: 99 });
    expect(band.dialsPerDay).toBe(300);
    expect(band.setsPerDay).toBe(3);
  });

  it("the default setter targets flow from 7 hours", () => {
    const { t } = targetsFor(DEFAULT_CONFIG, "anyone");
    expect(t.hoursPerDay).toBe(7);
    expect(t.dialsPerDay).toBe(343); // 7 x 49
    expect(t.bookingsPerDay).toBe(4.4); // 7 x 0.63
  });

  it("one person's hours override rebuilds their dials and sets, and a typed dials number is ignored", () => {
    const cfg: TeamTargetsConfig = { ...DEFAULT_CONFIG, users: { ben: { hoursPerDay: 5, dialsPerDay: 600 } } };
    const { t } = targetsFor(cfg, "ben");
    expect(t.dialsPerDay).toBe(245); // 5 x 49
    expect(t.bookingsPerDay).toBe(3.2); // 5 x 0.63 = 3.15
  });

  it("leaves a closer, who has no hours target, alone", () => {
    expect(buildFromHours({ showRate: 40, bookingsPerDay: 2 })).toEqual({ showRate: 40, bookingsPerDay: 2 });
  });
});
