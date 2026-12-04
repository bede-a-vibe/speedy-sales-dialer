import { useMemo, useState } from "react";
import { endOfWeek, format, startOfWeek } from "date-fns";
import { ChevronDown } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useCallLogsByDateRange } from "@/hooks/useCallLogs";
import { useBookedAppointmentsByDateRange, useRescheduleSlotsByDateRange } from "@/hooks/usePipelineItems";
import { useMyTargets } from "@/hooks/useMyTargets";
import { TargetSection } from "@/components/targets/TargetSection";
import { WORKING_DAYS_PER_WEEK } from "@/lib/kpiStandards";
import { myGoalItems } from "@/lib/myGoals";
import { getReportMetrics } from "@/lib/reportMetrics";
import { cn } from "@/lib/utils";
import { dashboardWindow } from "@/lib/dashboardWindow";

/**
 * My goals: the signed-in rep's day and week against their own Team KPIs
 * targets, at the tenure band they are in. Same source as the scorecards.
 */
export function DashboardTargetsOverview() {
  const { user } = useAuth();
  const { targets, bandLabel, tenureDay, isLoading: targetsLoading } = useMyTargets(user?.id);
  const [showMore, setShowMore] = useState(false);

  const today = format(new Date(), "yyyy-MM-dd");
  const weekStart = format(startOfWeek(new Date(), { weekStartsOn: 1 }), "yyyy-MM-dd");
  const weekEnd = format(endOfWeek(new Date(), { weekStartsOn: 1 }), "yyyy-MM-dd");

  const { data: dailyCallLogs = [], isLoading: dailyCallsLoading } = useCallLogsByDateRange(today, today);
  // The week shares one load with My numbers (this month): see dashboardWindow.
  const shared = useMemo(() => dashboardWindow(), [today]);
  const { data: weeklyCallLogs = [] } = useCallLogsByDateRange(weekStart, weekEnd, shared);
  const { data: dailyBookedAppointments = [], isLoading: dailyBookingsLoading } = useBookedAppointmentsByDateRange(today, today);
  const { data: weeklyBookedAppointments = [] } = useBookedAppointmentsByDateRange(weekStart, weekEnd, shared);
  // One fetch for the week; getReportMetrics keeps only the slots inside each range.
  const { data: rescheduleSlots = [] } = useRescheduleSlotsByDateRange(weekStart, weekEnd, shared);

  const myDailyMetrics = useMemo(
    () => getReportMetrics({ callLogs: dailyCallLogs, bookedItems: dailyBookedAppointments, rescheduleSlots, from: today, to: today, repUserId: user?.id }),
    [dailyBookedAppointments, dailyCallLogs, rescheduleSlots, today, user?.id],
  );
  const myWeeklyMetrics = useMemo(
    () => getReportMetrics({ callLogs: weeklyCallLogs, bookedItems: weeklyBookedAppointments, rescheduleSlots, from: weekStart, to: weekEnd, repUserId: user?.id }),
    [rescheduleSlots, user?.id, weekEnd, weekStart, weeklyBookedAppointments, weeklyCallLogs],
  );

  // Only gate first paint on the always-visible daily data; the week sits
  // behind the toggle and updates when it is ready.
  if (targetsLoading || dailyCallsLoading || dailyBookingsLoading) {
    return (
      <div className="rounded-lg border border-border bg-card p-5">
        <p className="text-sm text-muted-foreground animate-pulse">Loading targets…</p>
      </div>
    );
  }

  const ramp = bandLabel === "Day 91+" ? "" : ` Day ${tenureDay} with us: ${bandLabel} targets.`;

  return (
    <div className="space-y-4">
      <TargetSection
        title="My goals today"
        description={`Your targets from Team KPIs.${ramp}`}
        items={myGoalItems(targets, myDailyMetrics, 1)}
      />

      <button
        onClick={() => setShowMore((v) => !v)}
        className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors mx-auto"
      >
        <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", showMore && "rotate-180")} />
        {showMore ? "Show less" : "This week"}
      </button>

      {showMore && (
        <div className="animate-in fade-in-0 slide-in-from-top-2 duration-200">
          <TargetSection
            title="My goals this week"
            description={`Daily targets × ${WORKING_DAYS_PER_WEEK} working days.`}
            items={myGoalItems(targets, myWeeklyMetrics, WORKING_DAYS_PER_WEEK)}
          />
        </div>
      )}
    </div>
  );
}
