import { describe, expect, it } from "vitest";
import { RAMP } from "@/lib/kpiStandards";
import { myGoalItems } from "@/lib/myGoals";
import type { ReportMetrics } from "@/lib/reportMetrics";
import { DEFAULT_CONFIG, bandFunnel, bandTargets, dailyDialTarget, targetsFor, type TeamTargetsConfig } from "@/lib/teamTargets";

// 4 Dec 2026: Ben and Lachlan's Dashboard said 50 calls a day while Team KPIs
// said 385 and 343. The Dashboard read the old performance_targets table, which
// had no rows for them. Every rep-facing goal now comes from Team KPIs.
const cfg: TeamTargetsConfig = {
  ...DEFAULT_CONFIG,
  users: {
    ben: { dialsPerHour: 55, pickupRate: 20, convRate: 15, bookingsPerPickup: 8 },
    lachlan: { pickupRate: 20, convRate: 10 },
    typo: { dialsPerHour: -0.01 },
  },
};
const day91 = RAMP.at(-1)!;

describe("the daily dial target is the Team KPIs number", () => {
  it("uses the rep's own hours x dials per hour", () => {
    expect(dailyDialTarget(cfg, "ben")).toBe(385);
    expect(dailyDialTarget(cfg, "lachlan")).toBe(343);
  });

  it("someone with no override gets the setter role's number, never 50", () => {
    expect(dailyDialTarget(cfg, "new-starter")).toBe(343);
    expect(dailyDialTarget(cfg, undefined)).toBe(343);
  });

  it("a mistyped override falls back to the role's number", () => {
    expect(dailyDialTarget(cfg, "typo")).toBe(343);
  });

  it("follows a changed target", () => {
    const next = { ...cfg, users: { ...cfg.users, ben: { ...cfg.users.ben, dialsPerHour: 600 / 7 } } };
    expect(dailyDialTarget(next, "ben")).toBe(600);
  });

  it("is scaled by the tenure band's hours, the same as the scorecard", () => {
    for (const band of RAMP) {
      expect(dailyDialTarget(cfg, "ben", band)).toBe(bandTargets(targetsFor(cfg, "ben").t, band).dials);
    }
  });
});

describe("My goals cards", () => {
  const metrics = {
    dialer: { dials: 200, pickUps: 40, pickUpRate: 20, conversations: 8 },
    bookingsMade: { totalBookingsMade: 2, pickUpsToBookingRate: 5 },
  } as unknown as ReportMetrics;
  const byKey = (items: ReturnType<typeof myGoalItems>) => Object.fromEntries(items.map((i) => [i.key, i]));

  it("show today's counts and rates against the rep's targets", () => {
    const g = byKey(myGoalItems(bandFunnel(targetsFor(cfg, "ben").t, day91), metrics));
    expect(g.dials.targetValue).toBe(385);
    expect(g.pickups.targetValue).toBe(77);
    expect(g.conversations.targetValue).toBe(11.6);
    expect(g.sets.targetValue).toBe(6.2);
    expect(g.pickupRate.targetValue).toBe(20);
    expect(g.convRate.actualValue).toBe(20);
    expect(g.convRate.targetValue).toBe(15);
    expect(g.bookingsPerPickup.targetValue).toBe(8);
    expect(g.dials.formattedTarget).toBe("385");
    expect(g.bookingsPerPickup.formattedActual).toBe("5%");
  });

  it("a week is five days of counts and the same rates", () => {
    const g = byKey(myGoalItems(bandFunnel(targetsFor(cfg, "lachlan").t, day91), metrics, 5));
    expect(g.dials.targetValue).toBe(1715);
    expect(g.pickupRate.targetValue).toBe(20);
  });

  it("an earlier tenure band lowers the sets target, not the dials", () => {
    const g = byKey(myGoalItems(bandFunnel(targetsFor(cfg, "lachlan").t, RAMP[2]), metrics));
    expect(g.dials.targetValue).toBe(343);
    expect(g.sets.targetValue).toBe(2.5); // 68.6 pick-ups x (7% x 52%)
  });
});
