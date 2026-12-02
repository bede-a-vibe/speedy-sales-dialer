/** Time zones a rep can enter an appointment time in. */
export const BOOKING_TIME_ZONES: { tz: string; label: string }[] = [
  { tz: "Australia/Melbourne", label: "Melbourne (VIC)" },
  { tz: "Australia/Sydney", label: "Sydney (NSW/ACT)" },
  { tz: "Australia/Brisbane", label: "Brisbane (QLD)" },
  { tz: "Australia/Adelaide", label: "Adelaide (SA)" },
  { tz: "Australia/Darwin", label: "Darwin (NT)" },
  { tz: "Australia/Perth", label: "Perth (WA)" },
  { tz: "Australia/Hobart", label: "Hobart (TAS)" },
  { tz: "Pacific/Auckland", label: "Auckland (NZ)" },
];

/** The zone this browser is set to. */
export function browserTimeZone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || "Australia/Melbourne";
  } catch {
    return "Australia/Melbourne";
  }
}

/** Minutes the zone is ahead of UTC at the given instant. */
function offsetMinutes(tz: string, at: Date): number {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: tz,
    year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23",
  }).formatToParts(at);
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value ?? 0);
  const asUtc = Date.UTC(get("year"), get("month") - 1, get("day"), get("hour"), get("minute"), get("second"));
  return Math.round((asUtc - at.getTime()) / 60000);
}

/**
 * The instant at which a clock in `tz` reads the given date and time.
 * `month` is 1-12. Daylight saving is handled by the zone's own rules.
 */
export function zonedWallTimeToDate(
  tz: string,
  year: number,
  month: number,
  day: number,
  hours: number,
  minutes: number,
): Date {
  const wall = Date.UTC(year, month - 1, day, hours, minutes, 0, 0);
  // Two passes settle the offset when the first guess lands across a daylight saving change.
  let guess = wall - offsetMinutes(tz, new Date(wall)) * 60000;
  guess = wall - offsetMinutes(tz, new Date(guess)) * 60000;
  return new Date(guess);
}

/** "Thu 3 Dec, 3:00 pm" for an instant, read in the given zone. */
export function formatInZone(at: Date, tz: string): string {
  return new Intl.DateTimeFormat("en-AU", {
    timeZone: tz,
    weekday: "short", day: "numeric", month: "short",
    hour: "numeric", minute: "2-digit",
  }).format(at);
}
