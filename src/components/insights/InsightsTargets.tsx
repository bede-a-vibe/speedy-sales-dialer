import { useMemo } from "react";
import { ReportSection } from "@/components/reports/ReportSection";
import { ForecastingTab } from "@/components/analytics/ForecastingTab";
import { KpiPeriodTargets } from "@/components/targets/KpiPeriodTargets";
import { KpiScorecard } from "@/components/targets/KpiScorecard";
import { RampTargetsEditor } from "@/components/targets/RampTargetsEditor";
import type { ReportMetrics } from "@/lib/reportMetrics";

interface Props {
  dateFrom: string;
  dateTo: string;
  metrics: ReportMetrics;
  teamMetrics: ReportMetrics;
  activeRepId?: string;
  selectedRepLabel: string;
  bookings: any[];
}

/**
 * Insights → Targets: progress vs targets, forecasting, and target config —
 * everything target-shaped on exactly one tab.
 */
export function InsightsTargets({ dateFrom, dateTo, metrics, activeRepId, bookings }: Props) {
  const rangeDays = useMemo(() => {
    const a = new Date(dateFrom).getTime();
    const b = new Date(dateTo).getTime();
    return Math.max(1, Math.round((b - a) / 86400000) + 1);
  }, [dateFrom, dateTo]);

  const openBookings = useMemo(
    () => bookings.filter((b) => !b.appointment_outcome && b.status === "open"),
    [bookings],
  );
  const openBookingsValue = useMemo(
    () => openBookings.reduce((s, b) => s + Number(b.deal_value ?? 0) + Number(b.monthly_recurring_value ?? 0) * 12, 0),
    [openBookings],
  );

  return (
    <div className="space-y-5">
      <RampTargetsEditor />
      <KpiPeriodTargets userId={activeRepId} />
      <KpiScorecard userId={activeRepId} />
      <ReportSection
        title="Forecasting"
        description="Forward projection from current pace + open pipeline."
        collapsible
        defaultOpen={false}
      >
        <ForecastingTab
          metrics={metrics}
          rangeDays={rangeDays}
          openBookingsCount={openBookings.length}
          openBookingsValue={openBookingsValue}
        />
      </ReportSection>

    </div>
  );
}
