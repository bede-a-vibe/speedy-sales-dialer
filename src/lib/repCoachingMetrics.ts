import type { Tables } from "@/integrations/supabase/types";
import {
  ANSWERED_OUTCOMES,
  getTalkTimeSeconds,
  type ReportBookingItem,
  type ReportCallLog,
} from "./reportMetrics";
import { computeFunnel, type FunnelMetrics } from "./funnelMetrics";

type FullCallLog = Tables<"call_logs">;

export interface HourPickupRow {
  hour: number;
  dials: number;
  pickUps: number;
  pickUpRate: number; // 0..100
}

export interface HourBookingRow {
  hour: number;
  bookings: number;
  conversionPct: number; // bookings/dials
}

export interface RepCoachingScorecard {
  repUserId: string;
  totalDials: number;
  totalPickUps: number;
  totalBookings: number;
  immediateHangUps: number;
  immediateHangUpRate: number;
  funnel: FunnelMetrics;
  worstFunnelStage: { key: string; label: string; dropPct: number } | null;
  bestPickupHours: HourPickupRow[];
  bestBookingHours: HourBookingRow[];
  insightLines: string[];
}

const HOUR_LABELS = (h: number) => {
  const suffix = h >= 12 ? "pm" : "am";
  const hh = h % 12 || 12;
  return `${hh}${suffix}`;
};

const DAY_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

/** An hour needs this many dials before it can be called a best hour (6pm on 6 dials is noise). */
export const MIN_DIALS_PER_HOUR = 30;

function bestPickupHours(logs: FullCallLog[], minDials = MIN_DIALS_PER_HOUR, take = 3): HourPickupRow[] {
  const dials = new Array<number>(24).fill(0);
  const picks = new Array<number>(24).fill(0);
  for (const l of logs) {
    const h = new Date(l.created_at).getHours();
    dials[h] += 1;
    if (ANSWERED_OUTCOMES.has(l.outcome)) picks[h] += 1;
  }
  return Array.from({ length: 24 }, (_, h) => ({
    hour: h,
    dials: dials[h],
    pickUps: picks[h],
    pickUpRate: dials[h] > 0 ? Math.round((picks[h] / dials[h]) * 100) : 0,
  }))
    .filter((r) => r.dials >= minDials)
    .sort((a, b) => b.pickUpRate - a.pickUpRate || b.dials - a.dials)
    .slice(0, take);
}

function bestBookingHours(
  logs: FullCallLog[],
  bookings: ReportBookingItem[],
  repUserId: string,
  take = 3,
): HourBookingRow[] {
  const dials = new Array<number>(24).fill(0);
  const books = new Array<number>(24).fill(0);
  for (const l of logs) {
    dials[new Date(l.created_at).getHours()] += 1;
  }
  for (const b of bookings) {
    if (b.created_by !== repUserId) continue;
    if (!b.created_at) continue;
    books[new Date(b.created_at).getHours()] += 1;
  }
  return Array.from({ length: 24 }, (_, h) => ({
    hour: h,
    bookings: books[h],
    conversionPct: dials[h] > 0 ? Math.round((books[h] / dials[h]) * 100) : 0,
  }))
    .filter((r, h) => r.bookings >= 1 && dials[h] >= MIN_DIALS_PER_HOUR)
    .sort((a, b) => b.bookings - a.bookings || b.conversionPct - a.conversionPct)
    .slice(0, take);
}

function localDateKey(iso: string) {
  const d = new Date(iso);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

/**
 * Bookings the scorecards should count: first meetings booked inside the
 * window. The bookings hook also returns meetings booked earlier that sit in
 * the window; those are not this window's bookings and used to inflate the
 * scorecard totals, Best Booking Hours (÷ this window's dials) and the
 * "0 bookings on <day>" cue. Filter with this before computing scorecards.
 */
export function scorecardBookings<T extends { created_at: string | null; is_follow_up?: boolean; is_reschedule_slot?: boolean }>(
  bookings: T[],
  from: string,
  to: string,
): T[] {
  return bookings.filter((b) => {
    if (b.is_follow_up || b.is_reschedule_slot || !b.created_at) return false;
    const k = localDateKey(b.created_at);
    return k >= from && k <= to;
  });
}

export function formatHourLabel(hour: number): string {
  return HOUR_LABELS(hour);
}

function generateInsights(
  logs: FullCallLog[],
  bookings: ReportBookingItem[],
  repUserId: string,
  funnel: FunnelMetrics,
): string[] {
  const lines: string[] = [];

  // 0. Immediate hang-ups (highest priority — speaks directly to the opener)
  const immediate = logs.filter((l) => l.exit_reason_connection === "hung_up_immediately").length;
  if (logs.length >= 10) {
    const rate = logs.length > 0 ? (immediate / logs.length) * 100 : 0;
    if (rate >= 10) {
      lines.push(`Hung up before opener finished: ${immediate} calls (${Math.round(rate)}%) — review first 5 seconds`);
    }
  }

  // 1. Worst stage drop
  const worst = funnel.stages
    .slice(1)
    .filter((s) => s.dropFromPrev >= 50)
    .sort((a, b) => b.dropFromPrev - a.dropFromPrev)[0];
  if (worst) {
    lines.push(`Loses ${worst.dropFromPrev}% at ${worst.label}`);
  }

  // 2. Pickup rate AM vs PM (split at noon and at 3pm)
  const dialsByHour = new Array<number>(24).fill(0);
  const picksByHour = new Array<number>(24).fill(0);
  for (const l of logs) {
    const h = new Date(l.created_at).getHours();
    dialsByHour[h] += 1;
    if (ANSWERED_OUTCOMES.has(l.outcome)) picksByHour[h] += 1;
  }
  const sumRange = (start: number, end: number) => {
    let d = 0,
      p = 0;
    for (let h = start; h < end; h++) {
      d += dialsByHour[h];
      p += picksByHour[h];
    }
    return { d, p, rate: d > 0 ? p / d : 0 };
  };
  const morning = sumRange(7, 12);
  const afternoon = sumRange(12, 17);
  if (morning.d >= 10 && afternoon.d >= 10) {
    if (morning.rate > 0 && afternoon.rate / morning.rate <= 0.6) {
      const drop = Math.round((1 - afternoon.rate / morning.rate) * 100);
      lines.push(`Pickup rate drops ${drop}% in the afternoon`);
    } else if (afternoon.rate > 0 && morning.rate / afternoon.rate <= 0.6) {
      const drop = Math.round((1 - morning.rate / afternoon.rate) * 100);
      lines.push(`Pickup rate is ${drop}% lower in the morning`);
    }
  }

  // 3. Day-of-week with 0 bookings (only if rep has bookings overall and ≥10 dials on that day)
  const dialsByDow = new Array<number>(7).fill(0);
  const booksByDow = new Array<number>(7).fill(0);
  for (const l of logs) {
    const dow = (new Date(l.created_at).getDay() + 6) % 7;
    dialsByDow[dow] += 1;
  }
  for (const b of bookings) {
    if (b.created_by !== repUserId || !b.created_at) continue;
    const dow = (new Date(b.created_at).getDay() + 6) % 7;
    booksByDow[dow] += 1;
  }
  const totalBooks = booksByDow.reduce((a, b) => a + b, 0);
  if (totalBooks > 0) {
    for (let d = 0; d < 5; d++) {
      if (dialsByDow[d] >= 10 && booksByDow[d] === 0) {
        lines.push(`0 bookings on ${DAY_LABELS[d]}`);
        break;
      }
    }
  }

  // 4. Avg talk on pickups
  const pickLogs = logs.filter((l) => ANSWERED_OUTCOMES.has(l.outcome));
  if (pickLogs.length >= 5) {
    const totalSec = pickLogs.reduce((s, l) => s + getTalkTimeSeconds(l), 0);
    const avg = Math.round(totalSec / pickLogs.length);
    if (avg > 0 && avg < 60) {
      lines.push(`Avg talk on pickups: ${avg}s — opener may not be hooking`);
    }
  }

  return lines.slice(0, 4);
}

export function computeRepCoachingScorecard(
  repUserId: string,
  callLogs: FullCallLog[],
  bookedItems: ReportBookingItem[],
): RepCoachingScorecard {
  const repLogs = callLogs.filter((l) => l.user_id === repUserId);
  const funnel = computeFunnel(repLogs);

  const totalPickUps = repLogs.filter((l) => ANSWERED_OUTCOMES.has(l.outcome)).length;
  const totalBookings = bookedItems.filter((b) => b.created_by === repUserId).length;
  const immediateHangUps = repLogs.filter((l) => l.exit_reason_connection === "hung_up_immediately").length;
  const immediateHangUpRate = repLogs.length > 0 ? Math.round((immediateHangUps / repLogs.length) * 100) : 0;

  const worstStage = funnel.stages
    .slice(1)
    .filter((s) => s.dropFromPrev > 0)
    .sort((a, b) => b.dropFromPrev - a.dropFromPrev)[0];

  return {
    repUserId,
    totalDials: repLogs.length,
    totalPickUps,
    totalBookings,
    immediateHangUps,
    immediateHangUpRate,
    funnel,
    worstFunnelStage: worstStage
      ? { key: worstStage.key, label: worstStage.label, dropPct: worstStage.dropFromPrev }
      : null,
    bestPickupHours: bestPickupHours(repLogs),
    bestBookingHours: bestBookingHours(repLogs, bookedItems, repUserId),
    insightLines: generateInsights(repLogs, bookedItems, repUserId, funnel),
  };
}

export function computeAllRepScorecards(
  repIds: string[],
  callLogs: FullCallLog[],
  bookedItems: ReportBookingItem[],
): RepCoachingScorecard[] {
  return repIds
    .map((id) => computeRepCoachingScorecard(id, callLogs, bookedItems))
    .filter((s) => s.totalDials > 0)
    .sort((a, b) => b.totalDials - a.totalDials);
}
