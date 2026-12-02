import { describe, expect, it } from "vitest";
import { bestHoursExtent, getBestHoursCells, melbourneSlot, ratePer100, topSlots } from "@/lib/bestHours";

const at = (cells: ReturnType<typeof getBestHoursCells>, dow: number, hour: number) => cells[dow * 24 + hour];

describe("My best hours", () => {
  it("reads the weekday and hour in Melbourne, not UTC", () => {
    // 22:30 UTC Sunday 29 Nov 2026 = 9:30am Monday 30 Nov in Melbourne (UTC+11).
    expect(melbourneSlot("2026-11-29T22:30:00Z")).toEqual({ dayOfWeek: 0, hour: 9 });
    // 14:05 UTC Friday 3 Jul 2026 = 12:05am Saturday in Melbourne (UTC+10).
    expect(melbourneSlot("2026-07-03T14:05:00Z")).toEqual({ dayOfWeek: 5, hour: 0 });
    expect(melbourneSlot("nope")).toBeNull();
  });

  it("counts one setter's dials, 2-minute conversations and bookings per slot", () => {
    const logs = [
      { user_id: "ben", created_at: "2026-11-29T22:30:00Z", outcome: "booked", dialpad_talk_time_seconds: 400 },
      { user_id: "ben", created_at: "2026-11-29T22:40:00Z", outcome: "not_interested", dialpad_talk_time_seconds: 120 },
      { user_id: "ben", created_at: "2026-11-29T22:50:00Z", outcome: "no_answer", dialpad_talk_time_seconds: 119 },
      { user_id: "lachlan", created_at: "2026-11-29T22:55:00Z", outcome: "booked", dialpad_talk_time_seconds: 300 },
    ];
    const cells = getBestHoursCells(logs, "ben");
    expect(cells).toHaveLength(168);
    expect(at(cells, 0, 9)).toMatchObject({ dials: 3, conversations: 2, bookings: 1 });
    expect(cells.reduce((n, c) => n + c.dials, 0)).toBe(3);
  });

  it("only gives a rate to hours with enough dials, and ranks by it", () => {
    const cells = getBestHoursCells([], "ben");
    Object.assign(at(cells, 1, 10), { dials: 200, conversations: 10, bookings: 2 });
    Object.assign(at(cells, 2, 14), { dials: 40, conversations: 6, bookings: 0 });
    Object.assign(at(cells, 3, 8), { dials: 5, conversations: 3, bookings: 1 });
    expect(ratePer100(at(cells, 3, 8), "conversations")).toBeNull();
    expect(ratePer100(at(cells, 2, 14), "conversations")).toBe(15);
    expect(topSlots(cells, "conversations", "count").map((s) => s.cell.hour)).toEqual([10, 14, 8]);
    expect(topSlots(cells, "conversations", "rate").map((s) => s.cell.hour)).toEqual([14, 10]);
    expect(topSlots(cells, "bookings", "count").map((s) => s.cell.hour)).toEqual([10, 8]);
  });

  it("draws Mon to Fri and the hours dialled, with a weekend day only when it produced something", () => {
    const cells = getBestHoursCells([], "ben");
    at(cells, 0, 8).dials = 4;
    at(cells, 5, 18).dials = 1;
    expect(bestHoursExtent(cells)).toEqual({ days: [0, 1, 2, 3, 4], hours: [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18] });
    at(cells, 5, 18).bookings = 1;
    expect(bestHoursExtent(cells).days).toEqual([0, 1, 2, 3, 4, 5]);
  });
});
