import { describe, expect, it } from "vitest";
import { getMotivation } from "@/components/dashboard/DashboardGreeting";

describe("Dashboard greeting line", () => {
  it("is only legendary once the daily dial target is hit", () => {
    expect(getMotivation(56, 3, 133)).not.toMatch(/LEGENDARY/);
    expect(getMotivation(132, 3, 133)).not.toMatch(/LEGENDARY/);
    expect(getMotivation(133, 3, 133)).toMatch(/LEGENDARY/);
  });

  it("steps up with the share of the target", () => {
    expect(getMotivation(10, 0, 133)).toMatch(/Good start/);
    expect(getMotivation(56, 0, 133)).toMatch(/heating up/);
    expect(getMotivation(70, 0, 133)).toMatch(/Past halfway/);
    expect(getMotivation(110, 0, 133)).toMatch(/^23 to go/);
  });

  it("keeps the zero-call lines and survives a missing target", () => {
    expect(getMotivation(0, 4, 133)).toMatch(/4-day streak/);
    expect(getMotivation(0, 0, 133)).toMatch(/Ready/);
    expect(getMotivation(50, 0, 0)).toMatch(/LEGENDARY/);
  });
});
