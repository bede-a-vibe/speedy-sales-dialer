/**
 * Sales-cycle maths for the Clients page: booking → sign and booking → cash.
 *
 * "Booked" is when the setter booked the first meeting (the earliest booked
 * pipeline item's created_at), not the meeting time. contacts.meeting_booked_date
 * holds the meeting time and is overwritten on every rebook, so it under-counted
 * the cycle (ValleyWide: booked 2 Nov, showed as 6 Nov).
 *
 * All comparisons are Melbourne calendar days, so a booking made at 5pm and a
 * payment dated the next day are one day apart regardless of the browser.
 */

const TZ = "Australia/Melbourne";
const DATE_ONLY = /^\d{4}-\d{2}-\d{2}$/;

/** A Melbourne YYYY-MM-DD for a timestamp; a plain date string is kept as is. */
export function melbourneDateKey(value: string | null | undefined): string | null {
  if (!value) return null;
  if (DATE_ONLY.test(value)) return value;
  const d = new Date(value);
  if (isNaN(d.getTime())) return null;
  return new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
}

/**
 * Whole days from one Melbourne date to another. Null when either is missing,
 * or when the end comes before the start (a booking logged after the sign or
 * payment is a backfill, not a real cycle, so it stays out of the average).
 */
export function cycleDays(from: string | null | undefined, to: string | null | undefined): number | null {
  const a = melbourneDateKey(from);
  const b = melbourneDateKey(to);
  if (!a || !b) return null;
  const days = Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / 86_400_000);
  return days < 0 ? null : days;
}

/** Rounded mean of the non-null values, or null when there are none. */
export function averageDays(values: (number | null)[]): number | null {
  const v = values.filter((d): d is number => d != null);
  return v.length ? Math.round(v.reduce((s, d) => s + d, 0) / v.length) : null;
}

/** Earliest value per key, comparing as strings (ISO timestamps and dates sort correctly). */
export function earliestByKey<T>(rows: T[], key: (r: T) => string | null, value: (r: T) => string | null): Map<string, string> {
  const out = new Map<string, string>();
  for (const r of rows) {
    const k = key(r);
    const v = value(r);
    if (!k || !v) continue;
    const cur = out.get(k);
    if (!cur || v < cur) out.set(k, v);
  }
  return out;
}
