/**
 * Team KPI targets: role defaults (setter / closer) with per-person overrides.
 * All count targets are DAILY; weekly = ×5, monthly = ×18.6 (PRODUCTIVE_DAYS_PER_MONTH).
 * Rates are percentages. Stored in kpi_settings under key "team_targets".
 *
 * The setter targets are one funnel. You set productive hours a day, dials per
 * productive hour and the rates; every count is BUILT from the step before it
 * in buildFromHours(), so changing one number updates everything it feeds:
 *
 *   hours × dials per hour            = dials a day
 *   dials × pick-up rate              = pick-ups a day
 *   pick-ups × pick-up → conversation = conversations a day
 *   pick-ups × bookings per pick-up   = meetings set a day (÷ hours = bookings per hour)
 *   sets × qualified bookings         = qualified sets a day
 *   sets × show rate                  = showed a day
 *   qualified sets × qualified show   = qualified showed a day
 *   qualified showed × close rate     = closes a day
 *
 * Anything stored for a built number is ignored.
 */
import { DIALS_PER_PRODUCTIVE_HOUR, SS_HOURS, type RampBand } from "@/lib/kpiStandards";

export type TargetKey =
  | "hoursPerDay" | "dialsPerHour" | "dialsPerDay" | "pickupRate" | "pickupsPerDay" | "convRate" | "convsPerDay"
  | "bookingsPerPickup" | "bookingsPerDay" | "booksPerHour" | "qualifiedRate" | "qualifiedPerDay" | "showRate"
  | "showedPerDay" | "qualifiedShowRate" | "qualifiedShowedPerDay" | "closeRate" | "closesPerDay";

export type Targets = Record<TargetKey, number | null>;
export type RoleKey = "setter" | "closer";

export interface TeamTargetsConfig {
  roles: Record<RoleKey, Partial<Targets>>;
  userRole: Record<string, RoleKey>;
  users: Record<string, Partial<Targets>>;
}

/** In funnel order. `built` fields are worked out from the ones to their left and can't be typed. */
export const TARGET_FIELDS: { key: TargetKey; label: string; unit: "" | "%"; kind: "count" | "rate"; built?: string }[] = [
  { key: "hoursPerDay", label: "Productive hrs / day", unit: "", kind: "count" },
  { key: "dialsPerHour", label: "Dials / productive hr", unit: "", kind: "count" },
  { key: "dialsPerDay", label: "Dials / day", unit: "", kind: "count", built: "hours × dials per hour" },
  { key: "pickupRate", label: "Pick-up rate", unit: "%", kind: "rate" },
  { key: "pickupsPerDay", label: "Pick-ups / day", unit: "", kind: "count", built: "dials × pick-up rate" },
  // A conversation is a call with 2 minutes or more of talk time (lib/conversations).
  { key: "convRate", label: "Pick-up → conversation (2 min+)", unit: "%", kind: "rate" },
  { key: "convsPerDay", label: "Conversations / day", unit: "", kind: "count", built: "pick-ups × pick-up → conversation" },
  { key: "bookingsPerPickup", label: "Bookings per pick-up", unit: "%", kind: "rate" },
  { key: "bookingsPerDay", label: "Meetings set / day", unit: "", kind: "count", built: "pick-ups × bookings per pick-up" },
  { key: "booksPerHour", label: "Bookings / productive hr", unit: "", kind: "count", built: "meetings set ÷ hours" },
  { key: "qualifiedRate", label: "Qualified bookings", unit: "%", kind: "rate" },
  { key: "qualifiedPerDay", label: "Qualified sets / day", unit: "", kind: "count", built: "meetings set × qualified bookings" },
  { key: "showRate", label: "Show rate", unit: "%", kind: "rate" },
  { key: "showedPerDay", label: "Showed / day", unit: "", kind: "count", built: "meetings set × show rate" },
  { key: "qualifiedShowRate", label: "Qualified show rate", unit: "%", kind: "rate" },
  { key: "qualifiedShowedPerDay", label: "Qualified showed / day", unit: "", kind: "count", built: "qualified sets × qualified show rate" },
  { key: "closeRate", label: "Close rate", unit: "%", kind: "rate" },
  { key: "closesPerDay", label: "Closes / day", unit: "", kind: "count", built: "qualified showed × close rate" },
];

export const EMPTY_TARGETS = Object.fromEntries(TARGET_FIELDS.map((f) => [f.key, null])) as Targets;

export const DEFAULT_CONFIG: TeamTargetsConfig = {
  roles: {
    setter: { hoursPerDay: SS_HOURS, dialsPerHour: DIALS_PER_PRODUCTIVE_HOUR, pickupRate: 30, convRate: 24, bookingsPerPickup: 7, qualifiedRate: 85, showRate: 40, qualifiedShowRate: 50, closeRate: 25 },
    closer: { showRate: 40, qualifiedShowRate: 50, closeRate: 25, qualifiedRate: 85 },
  },
  userRole: {},
  users: {},
};

export function targetsFor(cfg: TeamTargetsConfig, userId: string): { role: RoleKey; t: Targets } {
  const role = cfg.userRole[userId] ?? "setter";
  const t = { ...EMPTY_TARGETS, ...(cfg.roles[role] ?? {}) } as Targets;
  for (const [k, v] of Object.entries(cfg.users[userId] ?? {})) if (v != null) (t as any)[k] = v;
  return { role, t: buildFromHours(t) };
}

const times = (a: number | null | undefined, b: number | null | undefined) => (a == null || b == null ? null : a * b);
const pctOf = (a: number | null | undefined, rate: number | null | undefined) => (a == null || rate == null ? null : (a * rate) / 100);
const round = (n: number | null, digits: number) => (n == null ? null : Math.round(n * 10 ** digits) / 10 ** digits);

/**
 * Fills in every built target from what is set, one funnel step at a time.
 * Steps use the unrounded number from the step before, so rounding never
 * compounds. Without productive hours (a closer) nothing is built and whatever
 * was stored is left as it is.
 */
export function buildFromHours<T extends Partial<Targets>>(t: T): T {
  if (t.hoursPerDay == null) return t;
  const dials = times(t.hoursPerDay, t.dialsPerHour);
  const pickups = pctOf(dials, t.pickupRate);
  const convs = pctOf(pickups, t.convRate);
  const sets = pctOf(pickups, t.bookingsPerPickup);
  const qualified = pctOf(sets, t.qualifiedRate);
  const showed = pctOf(sets, t.showRate);
  const qualifiedShowed = pctOf(qualified, t.qualifiedShowRate);
  const closes = pctOf(qualifiedShowed, t.closeRate);
  return {
    ...t,
    dialsPerDay: round(dials, 0),
    pickupsPerDay: round(pickups, 1),
    convsPerDay: round(convs, 1),
    bookingsPerDay: round(sets, 1),
    booksPerHour: sets == null || t.hoursPerDay <= 0 ? null : round(sets / t.hoursPerDay, 2),
    qualifiedPerDay: round(qualified, 1),
    showedPerDay: round(showed, 1),
    qualifiedShowedPerDay: round(qualifiedShowed, 1),
    closesPerDay: round(closes, 2),
  };
}

/** A rep's daily targets while they are in a tenure band. */
export interface BandTargets {
  hours: number | null;
  dials: number | null;
  pickupRate: number | null;
  sets: number | null;
  booksPerHour: number | null;
  /** Minimum bookings per productive hour to pass this band. */
  minToPass: number | null;
  showRate: number | null;
  showed: number | null;
  closed: number | null;
}

/**
 * The tenure ramp: scale the rep's full targets by the band's shares, then run
 * the same funnel. At 100% shares (day 91+) this is exactly their Team KPIs
 * targets.
 */
/** The rep's full targets scaled to a tenure band and run down the same funnel. */
export function bandFunnel(full: Targets, band: RampBand): Targets {
  const share = (v: number | null, pct: number | null) => (v == null || pct == null ? null : (v * pct) / 100);
  return buildFromHours({
    ...full,
    hoursPerDay: share(full.hoursPerDay, band.hoursShare),
    bookingsPerPickup: share(full.bookingsPerPickup, band.bookingShare),
    showRate: share(full.showRate, band.showShare),
    qualifiedShowRate: share(full.qualifiedShowRate, band.showShare),
  });
}

export function bandTargets(full: Targets, band: RampBand): BandTargets {
  const share = (v: number | null, pct: number | null) => (v == null || pct == null ? null : (v * pct) / 100);
  const t = bandFunnel(full, band);
  const built = t.hoursPerDay != null;
  return {
    hours: round(t.hoursPerDay, 1),
    dials: built ? t.dialsPerDay : null,
    pickupRate: t.pickupRate,
    sets: built ? t.bookingsPerDay : null,
    booksPerHour: built ? t.booksPerHour : null,
    minToPass: built ? round(share(t.booksPerHour, band.passShare), 2) : null,
    showRate: round(t.showRate, 0),
    showed: built ? t.showedPerDay : null,
    closed: built ? t.closesPerDay : null,
  };
}

/** Dials a day at the standard hours and pace, for when nothing usable is set. */
export const STANDARD_DIALS_PER_DAY = Math.round(SS_HOURS * DIALS_PER_PRODUCTIVE_HOUR);

/**
 * The one daily dial target a rep sees (Dashboard ring, greeting, badges, the
 * dialer's target bar): their own Team KPIs number. A person with no usable
 * number of their own (a closer with no hours, a mistyped override) gets the
 * setter role's, so the ring never shows zero.
 */
export function dailyDialTarget(cfg: TeamTargetsConfig, userId: string | null | undefined, band?: RampBand): number {
  const usable = (n: number | null | undefined) => (n != null && Number.isFinite(n) && n >= 1 ? Math.round(n) : null);
  const at = (t: Targets) => usable(band ? bandFunnel(t, band).dialsPerDay : t.dialsPerDay);
  const own = userId ? at(targetsFor(cfg, userId).t) : null;
  return own ?? at(targetsFor({ ...cfg, userRole: {}, users: {} }, "").t) ?? STANDARD_DIALS_PER_DAY;
}
