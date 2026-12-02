/**
 * Team KPI targets: role defaults (setter / closer) with per-person overrides.
 * All count targets are DAILY; weekly = ×5, monthly = ×18.6 (PRODUCTIVE_DAYS_PER_MONTH).
 * Rates are percentages. Stored in kpi_settings under key "team_targets".
 *
 * Productive hours a day is the number you set. Dials a day and meetings set a
 * day are BUILT from it (hours × dials per hour, hours × bookings per hour) in
 * targetsFor(); anything stored for those two is ignored.
 */
import { DIALS_PER_PRODUCTIVE_HOUR, SS_BOOKS_PER_HOUR, SS_HOURS, dialsFlowThrough, setsFlowThrough } from "@/lib/kpiStandards";

export type TargetKey =
  | "hoursPerDay" | "dialsPerHour" | "booksPerHour" | "dialsPerDay" | "pickupRate" | "convRate"
  | "bookingsPerDay" | "bookingsPerPickup" | "qualifiedRate" | "showRate"
  | "qualifiedShowRate" | "closeRate";

export type Targets = Record<TargetKey, number | null>;
export type RoleKey = "setter" | "closer";

export interface TeamTargetsConfig {
  roles: Record<RoleKey, Partial<Targets>>;
  userRole: Record<string, RoleKey>;
  users: Record<string, Partial<Targets>>;
}

export const TARGET_FIELDS: { key: TargetKey; label: string; unit: "" | "%"; kind: "count" | "rate"; built?: string }[] = [
  { key: "hoursPerDay", label: "Productive hrs / day", unit: "", kind: "count" },
  { key: "dialsPerHour", label: "Dials / productive hr", unit: "", kind: "count" },
  { key: "booksPerHour", label: "Bookings / productive hr", unit: "", kind: "count" },
  { key: "dialsPerDay", label: "Dials / day", unit: "", kind: "count", built: "hours × dials per hour" },
  { key: "bookingsPerDay", label: "Meetings set / day", unit: "", kind: "count", built: "hours × bookings per hour" },
  { key: "pickupRate", label: "Pick-up rate", unit: "%", kind: "rate" },
  // A conversation is a call with 2 minutes or more of talk time (lib/conversations).
  { key: "convRate", label: "Pick-up → conversation (2 min+)", unit: "%", kind: "rate" },
  { key: "bookingsPerPickup", label: "Bookings per pick-up", unit: "%", kind: "rate" },
  { key: "qualifiedRate", label: "Qualified bookings", unit: "%", kind: "rate" },
  { key: "showRate", label: "Show rate", unit: "%", kind: "rate" },
  { key: "qualifiedShowRate", label: "Qualified show rate", unit: "%", kind: "rate" },
  { key: "closeRate", label: "Close rate", unit: "%", kind: "rate" },
];

const EMPTY = Object.fromEntries(TARGET_FIELDS.map((f) => [f.key, null])) as Targets;

export const DEFAULT_CONFIG: TeamTargetsConfig = {
  roles: {
    setter: { hoursPerDay: SS_HOURS, dialsPerHour: DIALS_PER_PRODUCTIVE_HOUR, booksPerHour: SS_BOOKS_PER_HOUR, pickupRate: 30, convRate: 24, bookingsPerPickup: 7, qualifiedRate: 85, showRate: 40, qualifiedShowRate: 50, closeRate: 25 },
    closer: { showRate: 40, qualifiedShowRate: 50, closeRate: 25, qualifiedRate: 85 },
  },
  userRole: {},
  users: {},
};

export function targetsFor(cfg: TeamTargetsConfig, userId: string): { role: RoleKey; t: Targets } {
  const role = cfg.userRole[userId] ?? "setter";
  const t = { ...EMPTY, ...(cfg.roles[role] ?? {}) } as Targets;
  for (const [k, v] of Object.entries(cfg.users[userId] ?? {})) if (v != null) (t as any)[k] = v;
  return { role, t: buildFromHours(t) };
}

/**
 * Fills in the two built targets. With productive hours set, dials a day and
 * meetings set a day come from the per-hour rates. Without hours (a closer),
 * whatever was stored is left as it is.
 */
export function buildFromHours<T extends Partial<Targets>>(t: T): T {
  if (t.hoursPerDay == null) return t;
  return {
    ...t,
    dialsPerDay: t.dialsPerHour == null ? null : dialsFlowThrough(t.hoursPerDay, t.dialsPerHour),
    bookingsPerDay: t.booksPerHour == null ? null : setsFlowThrough(t.hoursPerDay, t.booksPerHour),
  };
}
