import { describe, expect, it } from "vitest";
import { currentWeekRange } from "@/hooks/useCallLogs";

describe("currentWeekRange", () => {
  it("runs Monday 00:00 to Sunday 23:59 for a midweek day", () => {
    const { monday, sunday } = currentWeekRange(new Date(2026, 11, 2, 17, 30)); // Wed 2 Dec 2026
    expect([monday.getFullYear(), monday.getMonth(), monday.getDate(), monday.getHours()]).toEqual([2026, 10, 30, 0]);
    expect([sunday.getMonth(), sunday.getDate(), sunday.getHours(), sunday.getMinutes()]).toEqual([11, 6, 23, 59]);
  });

  it("keeps Sunday in the week that started the Monday before", () => {
    const { monday, sunday } = currentWeekRange(new Date(2026, 11, 6, 9, 0)); // Sun 6 Dec 2026
    expect([monday.getMonth(), monday.getDate()]).toEqual([10, 30]);
    expect([sunday.getMonth(), sunday.getDate()]).toEqual([11, 6]);
  });
});
