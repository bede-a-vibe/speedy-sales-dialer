/**
 * The Dashboard's "My goals" cards: a rep's own counts and rates against their
 * Team KPIs targets (lib/teamTargets), for a day or a run of working days.
 */
import type { ReportMetrics } from "@/lib/reportMetrics";
import type { Targets } from "@/lib/teamTargets";

export interface TargetProgressItem {
  key: string;
  label: string;
  description: string;
  isRate: boolean;
  actualValue: number;
  targetValue: number | null;
  progress: number;
  hasTarget: boolean;
  formattedActual: string;
  formattedTarget: string;
}

const oneDecimal = (v: number) => (Math.round(v * 10) / 10).toLocaleString("en-AU");

export function formatGoalValue(isRate: boolean, value: number | null | undefined) {
  if (value == null || !Number.isFinite(value)) return "—";
  return isRate ? `${oneDecimal(value)}%` : oneDecimal(value);
}

/**
 * `days` is how many working days the actuals cover (1 = today, 5 = a week):
 * count targets are daily, so they scale with it; rates do not.
 */
export function myGoalItems(t: Targets, m: ReportMetrics, days = 1): TargetProgressItem[] {
  const { dials, pickUps, pickUpRate, conversations } = m.dialer;
  const rows: { key: string; label: string; description: string; isRate: boolean; actual: number; target: number | null }[] = [
    { key: "dials", label: "Dials", description: "Productive hours × dials per hour", isRate: false, actual: dials, target: t.dialsPerDay },
    { key: "pickups", label: "Pick-ups", description: "Someone answered", isRate: false, actual: pickUps, target: t.pickupsPerDay },
    { key: "conversations", label: "Conversations", description: "2 minutes or more of talk time", isRate: false, actual: conversations, target: t.convsPerDay },
    { key: "sets", label: "Meetings set", description: "Bookings you made", isRate: false, actual: m.bookingsMade.totalBookingsMade, target: t.bookingsPerDay },
    { key: "pickupRate", label: "Pick-up rate", description: "Pick-ups / dials", isRate: true, actual: pickUpRate, target: t.pickupRate },
    { key: "convRate", label: "Pick-up → conversation", description: "Conversations / pick-ups", isRate: true, actual: pickUps > 0 ? (conversations / pickUps) * 100 : 0, target: t.convRate },
    { key: "bookingsPerPickup", label: "Bookings per pick-up", description: "Meetings set / pick-ups", isRate: true, actual: m.bookingsMade.pickUpsToBookingRate, target: t.bookingsPerPickup },
  ];
  return rows.map((r) => {
    const usable = r.target != null && Number.isFinite(r.target) && r.target > 0;
    const targetValue = usable ? (r.isRate ? r.target! : r.target! * days) : null;
    return {
      key: r.key,
      label: r.label,
      description: r.description,
      isRate: r.isRate,
      actualValue: r.actual,
      targetValue,
      hasTarget: targetValue != null,
      progress: targetValue != null ? Math.min((r.actual / targetValue) * 100, 100) : 0,
      formattedActual: formatGoalValue(r.isRate, r.actual),
      formattedTarget: formatGoalValue(r.isRate, targetValue),
    };
  });
}
