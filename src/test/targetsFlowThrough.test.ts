import { describe, expect, it } from "vitest";
import { RAMP, SS_HOURS } from "@/lib/kpiStandards";
import { DEFAULT_CONFIG, bandTargets, buildFromHours, targetsFor, type TeamTargetsConfig } from "@/lib/teamTargets";

// Bede, 2 Dec 2026: set productive hours a day and everything else is built
// from it and the rates that are set. Dials and sets a day can't be typed.
describe("targets are built from productive hours", () => {
  it("the standard is 7 productive hours a day", () => {
    expect(SS_HOURS).toBe(7);
    expect(targetsFor(DEFAULT_CONFIG, "x").t.hoursPerDay).toBe(7);
  });

  // The tenure ramp is a share of the full targets, run down the same funnel.
  it("day 91+ is exactly the rep's Team KPIs targets, so the two screens agree", () => {
    const cfg: TeamTargetsConfig = { ...DEFAULT_CONFIG, users: { ben: { pickupRate: 20 } } };
    const full = targetsFor(cfg, "ben").t;
    const top = bandTargets(full, RAMP.at(-1)!);
    expect(top.hours).toBe(full.hoursPerDay);
    expect(top.dials).toBe(full.dialsPerDay);
    expect(top.sets).toBe(full.bookingsPerDay); // 4.8 with a 20% pick-up
    expect(top.booksPerHour).toBe(full.booksPerHour);
    expect(top.showRate).toBe(full.showRate);
    expect(top.showed).toBe(full.showedPerDay);
    expect(top.closed).toBe(full.closesPerDay);
    expect(top.minToPass).toBe(0.5); // 72% of 0.69
  });

  it("an earlier band scales bookings and show rate, not dials", () => {
    const full = targetsFor(DEFAULT_CONFIG, "x").t;
    const first = bandTargets(full, RAMP[1]); // days 1-30: 37% of bookings, 50% of show rate
    expect(first.hours).toBe(7);
    expect(first.dials).toBe(343);
    expect(first.sets).toBe(2.7); // 102.9 pick-ups x (7% x 37%)
    expect(first.booksPerHour).toBe(0.38);
    expect(first.minToPass).toBe(0.29); // 76% of it
    expect(first.showRate).toBe(20);
    expect(first.showed).toBe(0.5);
  });

  it("day 1 has shorter hours and no booking target", () => {
    const d1 = bandTargets(targetsFor(DEFAULT_CONFIG, "x").t, RAMP[0]);
    expect(d1.hours).toBe(3.7); // 53% of 7
    expect(d1.dials).toBe(182);
    expect(d1.sets).toBeNull();
    expect(d1.minToPass).toBeNull();
  });

  it("the default setter targets chain down the funnel from 7 hours", () => {
    const { t } = targetsFor(DEFAULT_CONFIG, "anyone");
    expect(t.hoursPerDay).toBe(7);
    expect(t.dialsPerDay).toBe(343); // 7 x 49
    expect(t.pickupsPerDay).toBe(102.9); // x 30%
    expect(t.convsPerDay).toBe(24.7); // pick-ups x 24%
    expect(t.bookingsPerDay).toBe(7.2); // pick-ups x 7%
    expect(t.booksPerHour).toBe(1.03); // sets / 7 hours
    expect(t.qualifiedPerDay).toBe(6.1); // sets x 85%
    expect(t.showedPerDay).toBe(2.9); // sets x 40%
    expect(t.qualifiedShowedPerDay).toBe(3.1); // qualified x 50%
    expect(t.closesPerDay).toBe(0.77); // qualified showed x 25%
  });

  it("changing one rate updates everything it feeds and nothing before it", () => {
    const cfg = (over: object): TeamTargetsConfig => ({ ...DEFAULT_CONFIG, users: { ben: over } });
    const base = targetsFor(cfg({}), "ben").t;
    // Qualified bookings 85 -> 60: qualified sets, qualified showed and closes drop; sets and showed don't move.
    const q = targetsFor(cfg({ qualifiedRate: 60 }), "ben").t;
    expect(q.bookingsPerDay).toBe(base.bookingsPerDay);
    expect(q.showedPerDay).toBe(base.showedPerDay);
    expect(q.qualifiedPerDay).toBe(4.3);
    expect(q.qualifiedShowedPerDay).toBe(2.2);
    expect(q.closesPerDay).toBe(0.54);
    // Pick-up rate 30 -> 20: everything from pick-ups down moves; dials don't.
    const p = targetsFor(cfg({ pickupRate: 20 }), "ben").t;
    expect(p.dialsPerDay).toBe(343);
    expect(p.pickupsPerDay).toBe(68.6);
    expect(p.bookingsPerDay).toBe(4.8);
    expect(p.booksPerHour).toBe(0.69);
  });

  it("one person's hours override rebuilds their numbers, and a typed built number is ignored", () => {
    const cfg: TeamTargetsConfig = { ...DEFAULT_CONFIG, users: { ben: { hoursPerDay: 5, dialsPerDay: 600, bookingsPerDay: 99, booksPerHour: 9 } } };
    const { t } = targetsFor(cfg, "ben");
    expect(t.dialsPerDay).toBe(245); // 5 x 49
    expect(t.bookingsPerDay).toBe(5.1); // 245 x 30% x 7%
    expect(t.booksPerHour).toBe(1.03);
  });

  it("leaves a closer, who has no hours target, alone", () => {
    expect(buildFromHours({ showRate: 40, bookingsPerDay: 2 })).toEqual({ showRate: 40, bookingsPerDay: 2 });
  });
});
