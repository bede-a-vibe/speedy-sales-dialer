/**
 * Team KPI targets: role defaults (setter / closer) with per-person overrides.
 * All count targets are DAILY; weekly = ×5, monthly = ×18.6 (PRODUCTIVE_DAYS_PER_MONTH).
 * Rates are percentages. Stored in kpi_settings under key "team_targets".
 */
import { SS_BOOKS_PER_HOUR, SS_HOURS, dialsFlowThrough, setsFlowThrough } from "@/lib/kpiStandards";

export type TargetKey =
  | "dialsPerDay" | "hoursPerDay" | "pickupRate" | "convRate"
  | "bookingsPerDay" | "bookingsPerPickup" | "qualifiedRate" | "showRate"
  | "qualifiedShowRate" | "closeRate";

export type Targets = Record<TargetKey, number | null>;
export type RoleKey = "setter" | "closer";

export interface TeamTargetsConfig {
  roles: Record<RoleKey, Partial<Targets>>;
  userRole: Record<string, RoleKey>;
  users: Record<string, Partial<Targets>>;
}

export const TARGET_FIELDS: { key: TargetKey; label: string; unit: "" | "%"; kind: "count" | "rate" }[] = [
  // Flows through from productive hours a day × dials per productive hour.
  { key: "dialsPerDay", label: "Dials / day", unit: "", kind: "count" },
  { key: "hoursPerDay", label: "Productive hrs / day", unit: "", kind: "count" },
  { key: "pickupRate", label: "Pick-up rate", unit: "%", kind: "rate" },
  // A conversation is a call with 2 minutes or more of talk time (lib/conversations).
  { key: "convRate", label: "Pick-up → conversation (2 min+)", unit: "%", kind: "rate" },
  // Flows through from productive hours a day × bookings per productive hour.
  { key: "bookingsPerDay", label: "Meetings set / day", unit: "", kind: "count" },
  { key: "bookingsPerPickup", label: "Bookings per pick-up", unit: "%", kind: "rate" },
  { key: "qualifiedRate", label: "Qualified bookings", unit: "%", kind: "rate" },
  { key: "showRate", label: "Show rate", unit: "%", kind: "rate" },
  { key: "qualifiedShowRate", label: "Qualified show rate", unit: "%", kind: "rate" },
  { key: "closeRate", label: "Close rate", unit: "%", kind: "rate" },
];

const EMPTY = Object.fromEntries(TARGET_FIELDS.map((f) => [f.key, null])) as Targets;

export const DEFAULT_CONFIG: TeamTargetsConfig = {
  roles: {
    setter: { dialsPerDay: dialsFlowThrough(SS_HOURS), hoursPerDay: SS_HOURS, pickupRate: 30, convRate: 24, bookingsPerDay: setsFlowThrough(SS_HOURS, SS_BOOKS_PER_HOUR), bookingsPerPickup: 7, qualifiedRate: 85, showRate: 40, qualifiedShowRate: 50, closeRate: 25 },
    closer: { showRate: 40, qualifiedShowRate: 50, closeRate: 25, qualifiedRate: 85 },
  },
  userRole: {},
  users: {},
};

export function targetsFor(cfg: TeamTargetsConfig, userId: string): { role: RoleKey; t: Targets } {
  const role = cfg.userRole[userId] ?? "setter";
  const t = { ...EMPTY, ...(cfg.roles[role] ?? {}) } as Targets;
  for (const [k, v] of Object.entries(cfg.users[userId] ?? {})) if (v != null) (t as any)[k] = v;
  return { role, t };
}
