/**
 * Setter KPI standards — the single source for targets, ramp and alert bands.
 * Productive hours are dials × 15 seconds + talk time (productiveDiallingHours,
 * changed 2 Dec 2026 from 25 seconds a dial + 5 minutes a booking). The
 * hours a day target is 7, set by Bede the same day. It is the number you
 * set; dials a day and meetings set a day are built from it (flowBand).
 *
 * The rate targets are benched on Bede's own cold calls over the 180 days to
 * 2 Dec 2026 (1,317 logged calls, 26 bookings): pick-up to conversation 24%,
 * bookings per pick-up 7%, bookings per productive hour 0.63, dials per
 * productive hour 49. Earlier ramp bands keep their old share of the day 91+
 * figure. Pick-up rate is NOT benched: setters cannot move it much, it only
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

/** Steady-state closes per show: the day 91+ close rate. */
export const CLOSE_PER_SHOW = 0.25;
export const WORKING_DAYS_PER_WEEK = 5;

/**
 * Meetings set a day is not a target of its own: it is what the other targets
 * flow through to, productive hours a day × bookings per productive hour.
 */
export function setsFlowThrough(hoursPerDay: number, booksPerHour: number | null): number | null {
  return booksPerHour == null ? null : Math.round(hoursPerDay * booksPerHour * 10) / 10;
}

/**
 * Dials a day is not a target of its own either: productive hours a day ×
 * dials per productive hour.
 */
export function dialsFlowThrough(hoursPerDay: number, dialsPerHour: number | null = DIALS_PER_PRODUCTIVE_HOUR): number | null {
  return dialsPerHour == null ? null : Math.round(hoursPerDay * dialsPerHour);
}

// Day 91+ figures. Every other row flows from these three.
export const SS_HOURS = 7;
export const SS_BOOKS_PER_HOUR = 0.63;
export const DIALS_PER_PRODUCTIVE_HOUR = 49;
const SS_SHOW_RATE = 0.4;
const ssRow = (metric: string, daily: number, digits: number) => {
  const r = (n: number) => Math.round(n * 10 ** digits) / 10 ** digits;
  // Whole-number rows (dials) stay whole across the week and month; the rest keep one decimal.
  const p = (n: number) => (digits === 0 ? Math.round(n) : Math.round(n * 10) / 10);
  return { metric, daily: r(daily), weekly: p(r(daily) * WORKING_DAYS_PER_WEEK), monthly: p(r(daily) * PRODUCTIVE_DAYS_PER_MONTH) };
};
const SS_SETS = SS_HOURS * SS_BOOKS_PER_HOUR;

export const STEADY_STATE = [
  ssRow("Productive dialling hours", SS_HOURS, 1),
  { metric: "Dials per productive hour", daily: DIALS_PER_PRODUCTIVE_HOUR, weekly: DIALS_PER_PRODUCTIVE_HOUR, monthly: DIALS_PER_PRODUCTIVE_HOUR },
  ssRow("Dials", SS_HOURS * DIALS_PER_PRODUCTIVE_HOUR, 0),
  { metric: "Bookings per productive hour", daily: SS_BOOKS_PER_HOUR, weekly: SS_BOOKS_PER_HOUR, monthly: SS_BOOKS_PER_HOUR },
  ssRow("Meetings set", SS_SETS, 1),
  ssRow("Meetings showed", SS_SETS * SS_SHOW_RATE, 1),
  ssRow("Deals closed", SS_SETS * SS_SHOW_RATE * CLOSE_PER_SHOW, 2),
];

export interface RampBand {
  label: string;
  fromDay: number;
  toDay: number;
  hoursPerDay: number;
  booksPerHour: number | null;
  setsPerDay: number | null;
  showRate: number | null;
  minToPass: number | null;
  /** Dials per productive hour. With hoursPerDay it builds dialsPerDay. */
  dialsPerHour: number | null;
  dialsPerDay: number | null;
  pickupRate: number | null;
  closeRate: number | null;
}

/**
 * Rebuilds the two built numbers on a band from what is set on it: dials a day
 * and meetings set a day. Productive hours a day is the number you set; these
 * follow it. Anything stored for them is ignored.
 */
export function flowBand(b: RampBand): RampBand {
  return { ...b, dialsPerDay: dialsFlowThrough(b.hoursPerDay, b.dialsPerHour), setsPerDay: setsFlowThrough(b.hoursPerDay, b.booksPerHour) };
}

// setsPerDay and dialsPerDay are filled in below from hours × bookings per hour and hours × dials
// per hour, so they always flow through.
export const RAMP: RampBand[] = ([
  { label: "Day 1", fromDay: 1, toDay: 1, hoursPerDay: 3, booksPerHour: null, setsPerDay: null, showRate: null, minToPass: null, dialsPerDay: null, pickupRate: 30, closeRate: 25 },
  { label: "Days 1–30", fromDay: 2, toDay: 30, hoursPerDay: SS_HOURS, booksPerHour: 0.23, setsPerDay: null, showRate: 20, minToPass: 0.18, dialsPerDay: null, pickupRate: 30, closeRate: 25 },
  { label: "Days 31–60", fromDay: 31, toDay: 60, hoursPerDay: SS_HOURS, booksPerHour: 0.33, setsPerDay: null, showRate: 28, minToPass: 0.25, dialsPerDay: null, pickupRate: 30, closeRate: 25 },
  { label: "Days 61–90", fromDay: 61, toDay: 90, hoursPerDay: SS_HOURS, booksPerHour: 0.5, setsPerDay: null, showRate: 35, minToPass: 0.39, dialsPerDay: null, pickupRate: 30, closeRate: 25 },
  { label: "Day 91+", fromDay: 91, toDay: Infinity, hoursPerDay: SS_HOURS, booksPerHour: 0.63, setsPerDay: null, showRate: 40, minToPass: 0.46, dialsPerDay: null, pickupRate: 30, closeRate: 25 },
] as RampBand[]).map((b) => flowBand({ ...b, dialsPerHour: DIALS_PER_PRODUCTIVE_HOUR }));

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


export interface DailyTargets { hours: number; sets: number | null; showed: number | null; closed: number | null; booksPerHour: number | null; dials: number | null; pickupRate: number | null }

export function dailyTargetsFor(band: RampBand): DailyTargets {
  const sets = band.setsPerDay;
  const showed = sets != null && band.showRate != null ? sets * (band.showRate / 100) : null;
  return { hours: band.hoursPerDay, sets, showed, closed: showed != null ? showed * (band.closeRate != null ? band.closeRate / 100 : CLOSE_PER_SHOW) : null, booksPerHour: band.booksPerHour, dials: band.dialsPerDay ?? null, pickupRate: band.pickupRate ?? null };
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
