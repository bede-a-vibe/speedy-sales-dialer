import { isConversation } from "./conversations";

/**
 * Dashboard > My best hours: one setter's calls by the Melbourne weekday and
 * hour they were made. Conversations are calls with 2 minutes or more of talk
 * time (lib/conversations); a booking is credited to the hour of the call that
 * booked it, the same rule as the hourly table.
 */
export interface BestHourCell {
  /** 0 = Mon ... 6 = Sun */
  dayOfWeek: number;
  hour: number;
  dials: number;
  conversations: number;
  bookings: number;
}

export type BestHourMetric = "conversations" | "bookings";

export interface BestHoursLog {
  user_id?: string | null;
  created_at?: string | null;
  outcome?: string | null;
  dialpad_talk_time_seconds?: number | string | null;
}

/** A cell needs this many dials before its per-100-dials rate is shown. */
export const BEST_HOURS_MIN_DIALS = 30;

export const BEST_HOURS_DAY_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const MELBOURNE_SLOT = new Intl.DateTimeFormat("en-AU", {
  timeZone: "Australia/Melbourne",
  weekday: "short",
  hour: "2-digit",
  hourCycle: "h23",
});
const DOW: Record<string, number> = { Mon: 0, Tue: 1, Wed: 2, Thu: 3, Fri: 4, Sat: 5, Sun: 6 };

/** Melbourne weekday (0 = Mon) and hour of a timestamp, whatever the viewer's own time zone. */
export function melbourneSlot(iso: string): { dayOfWeek: number; hour: number } | null {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  let day = "";
  let hour = NaN;
  for (const part of MELBOURNE_SLOT.formatToParts(d)) {
    if (part.type === "weekday") day = part.value;
    if (part.type === "hour") hour = Number(part.value) % 24;
  }
  const dayOfWeek = DOW[day];
  if (dayOfWeek == null || Number.isNaN(hour)) return null;
  return { dayOfWeek, hour };
}

/** All 7 x 24 cells for one setter. */
export function getBestHoursCells(callLogs: BestHoursLog[], repUserId: string): BestHourCell[] {
  const cells: BestHourCell[] = [];
  for (let dow = 0; dow < 7; dow++) {
    for (let h = 0; h < 24; h++) cells.push({ dayOfWeek: dow, hour: h, dials: 0, conversations: 0, bookings: 0 });
  }
  for (const log of callLogs) {
    if (log.user_id !== repUserId || !log.created_at) continue;
    const slot = melbourneSlot(log.created_at);
    if (!slot) continue;
    const cell = cells[slot.dayOfWeek * 24 + slot.hour];
    cell.dials += 1;
    if (isConversation(log)) cell.conversations += 1;
    if (log.outcome === "booked") cell.bookings += 1;
  }
  return cells;
}

/** Per 100 dials, or null when the cell has too few dials to say anything. */
export function ratePer100(cell: BestHourCell, metric: BestHourMetric, minDials = BEST_HOURS_MIN_DIALS): number | null {
  if (cell.dials < minDials) return null;
  return (cell[metric] / cell.dials) * 100;
}

/** The days and hours worth drawing: Mon to Fri always, a weekend day only if something happened on it. */
export function bestHoursExtent(cells: BestHourCell[]): { days: number[]; hours: number[] } {
  let minHour = 9;
  let maxHour = 16;
  const weekend = new Set<number>();
  for (const c of cells) {
    if (c.dials === 0) continue;
    if (c.hour < minHour) minHour = c.hour;
    if (c.hour > maxHour) maxHour = c.hour;
    if (c.dayOfWeek > 4 && (c.conversations > 0 || c.bookings > 0)) weekend.add(c.dayOfWeek);
  }
  const days = [0, 1, 2, 3, 4, ...[5, 6].filter((d) => weekend.has(d))];
  const hours = Array.from({ length: maxHour - minHour + 1 }, (_, i) => minHour + i);
  return { days, hours };
}

export function formatHour(hour: number): string {
  return `${hour % 12 || 12}${hour >= 12 ? "pm" : "am"}`;
}

/** The strongest slots for a metric, by count or by rate per 100 dials. Empty cells never rank. */
export function topSlots(
  cells: BestHourCell[],
  metric: BestHourMetric,
  mode: "count" | "rate",
  n = 3,
): Array<{ cell: BestHourCell; value: number }> {
  return cells
    .map((cell) => ({ cell, value: mode === "count" ? cell[metric] : ratePer100(cell, metric) ?? 0 }))
    .filter((s) => s.value > 0)
    .sort((a, b) => b.value - a.value || b.cell.dials - a.cell.dials || a.cell.dayOfWeek - b.cell.dayOfWeek || a.cell.hour - b.cell.hour)
    .slice(0, n);
}

/** Totals by hour across the shown days, and by day across the shown hours. */
export function bestHoursTotals(cells: BestHourCell[], metric: BestHourMetric) {
  const byHour = new Map<number, { dials: number; hits: number }>();
  const byDay = new Map<number, { dials: number; hits: number }>();
  for (const c of cells) {
    const h = byHour.get(c.hour) ?? { dials: 0, hits: 0 };
    h.dials += c.dials;
    h.hits += c[metric];
    byHour.set(c.hour, h);
    const d = byDay.get(c.dayOfWeek) ?? { dials: 0, hits: 0 };
    d.dials += c.dials;
    d.hits += c[metric];
    byDay.set(c.dayOfWeek, d);
  }
  return { byHour, byDay };
}
