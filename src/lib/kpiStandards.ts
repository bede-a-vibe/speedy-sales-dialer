/**
 * Setter KPI standards — the single source for targets, ramp and alert bands.
 * Productive hours are dials × 15 seconds + talk time (productiveDiallingHours,
 * changed 2 Dec 2026 from 25 seconds a dial + 5 minutes a booking). The
 * hours a day target is 7, set by Bede the same day. It is the number you
 * set; every other count is built from it down one funnel (lib/teamTargets).
 *
 * The rate targets are benched on Bede's own cold calls over the 180 days to
 * 2 Dec 2026 (1,317 logged calls, 26 bookings): pick-up to conversation 24%,
 * bookings per pick-up 7%, dials per productive hour 49. Earlier ramp bands
 * are a share of the full figure. Pick-up rate is NOT benched: setters cannot move it much, it only
 * drops when calls are cut off before they ring out.
 *
 * The 15-minute idle cutoff only feeds the fallback for reps with no call
 * rows. It is LOCKED: changing it moves that fallback more than 4x.
 */
export const PRODUCTIVE_IDLE_CUTOFF_MIN = 15;

const MELBOURNE_DAY = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Australia/Melbourne",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

/**
 * The reporting day for every KPI: a Melbourne calendar day.
 *
 * Days worked is the denominator for hours/day against the hours-a-day target, so it
 * cannot depend on the viewer's machine. This was previously duplicated in
 * three KPI components using local getFullYear()/getMonth()/getDate(), which
 * silently shifted day boundaries for anyone outside Melbourne.
 */
export const melbourneDayKey = (ms: number) => MELBOURNE_DAY.format(new Date(ms));
/** 223 working days/yr after holidays + leave ÷ 12. Never 21.7. */
export const PRODUCTIVE_DAYS_PER_MONTH = 18.6;

export const WORKING_DAYS_PER_WEEK = 5;

// The two standard day 91+ inputs the setter funnel starts from (lib/teamTargets).
export const SS_HOURS = 7;
export const DIALS_PER_PRODUCTIVE_HOUR = 49;

/**
 * A tenure band is a ramp, not a second set of targets. Each band says what
 * share of the rep's FULL targets (Targets, Team KPIs) applies while they are
 * that new; lib/teamTargets bandTargets() runs the same funnel on the scaled
 * inputs. Day 91+ is 100% of everything, so the tenure numbers and the Team
 * KPIs numbers can never disagree.
 */
export interface RampBand {
  label: string;
  fromDay: number;
  toDay: number;
  /** % of the full productive hours a day. */
  hoursShare: number;
  /** % of the full bookings per pick-up. null = no booking target yet (day 1). */
  bookingShare: number | null;
  /** % of the full show rates. null = no show target yet. */
  showShare: number | null;
  /** Minimum bookings per productive hour to pass, as a % of this band's own bookings per hour. */
  passShare: number | null;
}

// Shares carried over from the old ramp: bookings 0.33 / 0.47 / 0.72 / 0.9 an hour, show rate
// 20 / 28 / 35 / 40%, minimum to pass 0.25 / 0.35 / 0.55 / 0.65, and 4 of 7.5 hours on day 1.
export const RAMP: RampBand[] = [
  { label: "Day 1", fromDay: 1, toDay: 1, hoursShare: 53, bookingShare: null, showShare: null, passShare: null },
  { label: "Days 1–30", fromDay: 2, toDay: 30, hoursShare: 100, bookingShare: 37, showShare: 50, passShare: 76 },
  { label: "Days 31–60", fromDay: 31, toDay: 60, hoursShare: 100, bookingShare: 52, showShare: 70, passShare: 74 },
  { label: "Days 61–90", fromDay: 61, toDay: 90, hoursShare: 100, bookingShare: 80, showShare: 88, passShare: 76 },
  { label: "Day 91+", fromDay: 91, toDay: Infinity, hoursShare: 100, bookingShare: 100, showShare: 100, passShare: 72 },
];

export function rampForTenure(startIso: string | null | undefined, now = new Date(), bands: RampBand[] = RAMP): { band: RampBand; day: number } {
  const day = startIso ? Math.max(1, Math.floor((now.getTime() - new Date(startIso).getTime()) / 86_400_000) + 1) : 91;
  return { band: bands.find((b) => day >= b.fromDay && day <= b.toDay) ?? bands[bands.length - 1], day };
}

export type DiagKey =
  | "dials_per_hour" | "pickup_rate" | "pickup_to_conversation"
  | "bookings_per_pickup" | "showed_to_qualified";

/** target and below are null when no band has been set: the row shows the number and never alerts. */
export interface DiagBand { key: DiagKey; label: string; target: number | null; below: number | null; above?: number; unit: "%" | "/hr"; note: string }

export const DIAGNOSTICS: DiagBand[] = [
  { key: "dials_per_hour", label: "Dials per productive hour", target: DIALS_PER_PRODUCTIVE_HOUR, below: 34, above: 69, unit: "/hr", note: "Over 69 = list-burning" },
  { key: "pickup_rate", label: "Pickup rate", target: 30, below: 25, unit: "%", note: "Not a coaching number. Low only if calls are cut off before they ring out" },
  // Bede's own rate over 180 days. No alert threshold given, so the row shows the target and never alerts.
  { key: "pickup_to_conversation", label: "Pickup → conversation (2 min+)", target: 24, below: null, unit: "%", note: "2 minutes or more of talk time" },
  { key: "bookings_per_pickup", label: "Bookings per pickup", target: 7, below: 4, unit: "%", note: "Measured" },
  { key: "showed_to_qualified", label: "Showed → qualified", target: 85, below: 80, unit: "%", note: "Measured from booked calls" },
];

export type BandStatus = "ok" | "low" | "high" | "none";
export function bandStatus(key: DiagKey, value: number | null): BandStatus {
  const b = DIAGNOSTICS.find((d) => d.key === key);
  if (!b || value == null || !Number.isFinite(value)) return "none";
  if (b.above != null && value > b.above) return "high";
  if (b.below != null && value < b.below) return "low";
  return "ok";
}

/**
 * Productive hours from dial timestamps: consecutive dials ≤15 min apart form
 * one session; hours = sum of session spans. Locked cutoff — do not expose.
 */
export function productiveHours(timestamps: number[]): number {
  if (timestamps.length < 2) return 0;
  const t = [...timestamps].sort((a, b) => a - b);
  const cutoff = PRODUCTIVE_IDLE_CUTOFF_MIN * 60_000;
  let ms = 0;
  for (let i = 1; i < t.length; i++) {
    const gap = t[i] - t[i - 1];
    if (gap <= cutoff) ms += gap;
  }
  return ms / 3_600_000;
}


/** Full-period multiplier: day = 1, week = 5, month = 18.6 productive days. */
export function periodDays(period: "day" | "week" | "month"): number {
  return period === "day" ? 1 : period === "week" ? WORKING_DAYS_PER_WEEK : PRODUCTIVE_DAYS_PER_MONTH;
}

/** Locked dial-time allowance per dial (ring + connect handling), per owner definition. */
export const DIAL_SECONDS_PER_DIAL = 15;

/**
 * Productive dialling hours, owner definition: (dials × 15 seconds) + connected
 * talk time. Changed 2 Dec 2026 from 25 seconds a dial plus 5 minutes a booking.
 *
 * Fed by fetchProductiveHours(), which counts calls from BOTH Dialpad and GHL.
 * Reps with no call rows in either system fall back to productiveHours() above,
 * which measures spans between dial timestamps instead.
 */
export function productiveDiallingHours(dials: number, talkTimeSeconds: number): number {
  return (dials * DIAL_SECONDS_PER_DIAL + (talkTimeSeconds || 0)) / 3600;
}

/** Auto no-answer: hang up and log No Answer after ~3.5 rings (AU ring cadence ≈ 6s). */
export const AUTO_NO_ANSWER_SECONDS = 21;

/** Call states that count as "still ringing, nobody has answered". */
export function isRingingState(state: string | null | undefined): boolean {
  return state === "connecting" || state === "calling" || state === "ringing";
}

/** True once a still-ringing call has rung for the full auto no-answer window. */
export function shouldAutoNoAnswer(state: string | null | undefined, ringingSeconds: number): boolean {
  return isRingingState(state) && ringingSeconds >= AUTO_NO_ANSWER_SECONDS;
}
