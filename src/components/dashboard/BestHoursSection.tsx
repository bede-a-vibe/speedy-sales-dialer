import { Fragment, useMemo, useState } from "react";
import { DashboardFold } from "@/components/dashboard/DashboardFold";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { useAuth } from "@/hooks/useAuth";
import { useAdminAccess } from "@/hooks/useUserRole";
import { useCallLogsByDateRange } from "@/hooks/useCallLogs";
import { useSalesReps } from "@/hooks/usePipelineItems";
import { useRepCompPlans } from "@/hooks/useFunnelTracker";
import { shiftDateKey, todayDateKey } from "@/lib/reportMetrics";
import {
  BEST_HOURS_DAY_LABELS,
  BEST_HOURS_MIN_DIALS,
  bestHoursExtent,
  bestHoursTotals,
  formatHour,
  getBestHoursCells,
  ratePer100,
  topSlots,
  type BestHourCell,
  type BestHourMetric,
} from "@/lib/bestHours";
import { cn } from "@/lib/utils";

type Mode = "count" | "rate";

/**
 * Dashboard: when a setter has the most conversations (2 minutes or more) and
 * books the most meetings, by weekday and hour. Open by default for setters;
 * one line for everyone else, so the 90 days of calls only load when wanted.
 */
export function BestHoursSection() {
  const { user } = useAuth();
  const { data: plans = [] } = useRepCompPlans();
  // Open by default for setters on a pay plan (Ben, Lachlan); everyone else opens it themselves.
  const isSetter = !!user && plans.some((p) => p.role === "setter" && p.user_id === user.id);
  return (
    <DashboardFold id="best-hours" defaultOpen={isSetter} title="My best hours" summary="When you have the most 2-minute conversations and book the most meetings">
      <BestHoursPanel />
    </DashboardFold>
  );
}

export function BestHoursPanel() {
  const { user } = useAuth();
  const { canViewAdmin } = useAdminAccess();
  const { data: allReps = [] } = useSalesReps();
  const { data: plans = [] } = useRepCompPlans();
  const [days, setDays] = useState("90");
  const [mode, setMode] = useState<Mode>("count");
  const [picked, setPicked] = useState<string | null>(null);

  // Setters on a pay plan, plus you: not every login (test users, former staff).
  const { reps, setterIds } = useMemo(() => {
    const setterIds = new Set(plans.filter((p) => p.role === "setter").map((p) => p.user_id));
    return { reps: allReps.filter((r) => setterIds.has(r.user_id) || r.user_id === user?.id), setterIds };
  }, [allReps, plans, user?.id]);
  // Admins and coaches who are not setters themselves open on the first setter.
  const defaultId = canViewAdmin && user && !setterIds.has(user.id) ? reps.find((r) => setterIds.has(r.user_id))?.user_id ?? user.id : user?.id;
  const setterId = (canViewAdmin ? picked : null) ?? defaultId;
  const own = setterId === user?.id;

  const to = todayDateKey();
  const from = shiftDateKey(to, -(Number(days) - 1));
  const { data: callLogs = [], isLoading } = useCallLogsByDateRange(from, to);
  const cells = useMemo(() => (setterId ? getBestHoursCells(callLogs, setterId) : []), [callLogs, setterId]);
  const extent = useMemo(() => bestHoursExtent(cells), [cells]);
  const totalDials = useMemo(() => cells.reduce((n, c) => n + c.dials, 0), [cells]);

  if (!user) return null;
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <p className="max-w-2xl text-xs text-muted-foreground">
          {own ? "Your" : "Their"} calls by the day and hour they were made, Melbourne time. A conversation is 2 minutes or more of talk time.
          A booking counts in the hour of the call that booked it.
          {mode === "rate" ? ` Per 100 dials shows which hours pay best for the dialling done; an hour needs ${BEST_HOURS_MIN_DIALS}+ dials to count.` : ""}
        </p>
        <div className="flex flex-wrap items-center gap-2">
          {canViewAdmin ? (
            <Select value={setterId ?? ""} onValueChange={setPicked}>
              <SelectTrigger className="h-8 w-[160px] text-xs" aria-label="Setter">
                <SelectValue placeholder="Setter" />
              </SelectTrigger>
              <SelectContent>
                {reps.map((r) => (
                  <SelectItem key={r.user_id} value={r.user_id}>
                    {r.display_name || r.email}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          ) : null}
          <Select value={mode} onValueChange={(v) => setMode(v as Mode)}>
            <SelectTrigger className="h-8 w-[140px] text-xs" aria-label="Show">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="count">Totals</SelectItem>
              <SelectItem value="rate">Per 100 dials</SelectItem>
            </SelectContent>
          </Select>
          <Select value={days} onValueChange={setDays}>
            <SelectTrigger className="h-8 w-[140px] text-xs" aria-label="Date range">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="30">Last 30 days</SelectItem>
              <SelectItem value="90">Last 90 days</SelectItem>
              <SelectItem value="180">Last 180 days</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {isLoading ? (
        <p className="py-6 text-center text-sm text-muted-foreground">Loading calls...</p>
      ) : totalDials === 0 ? (
        <p className="py-6 text-center text-sm text-muted-foreground">No calls in the last {days} days.</p>
      ) : (
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
          <BestHoursGrid title="Conversations (2 min+)" unit="conversation" metric="conversations" mode={mode} cells={cells} extent={extent} />
          <BestHoursGrid title="Bookings" unit="booking" metric="bookings" mode={mode} cells={cells} extent={extent} />
        </div>
      )}
    </div>
  );
}

const fmtRate = (v: number) => (v >= 10 ? String(Math.round(v)) : v.toFixed(1));

function BestHoursGrid({
  title,
  unit,
  metric,
  mode,
  cells,
  extent,
}: {
  title: string;
  unit: string;
  metric: BestHourMetric;
  mode: Mode;
  cells: BestHourCell[];
  extent: { days: number[]; hours: number[] };
}) {
  const { shown, max, total, best, totals } = useMemo(() => {
    const hourSet = new Set(extent.hours);
    const daySet = new Set(extent.days);
    const shown = cells.filter((c) => hourSet.has(c.hour) && daySet.has(c.dayOfWeek));
    const valueOf = (c: BestHourCell) => (mode === "count" ? c[metric] : ratePer100(c, metric) ?? 0);
    return {
      shown,
      max: shown.reduce((m, c) => Math.max(m, valueOf(c)), 0),
      total: shown.reduce((n, c) => n + c[metric], 0),
      best: topSlots(shown, metric, mode, 3),
      totals: bestHoursTotals(shown, metric),
    };
  }, [cells, extent, metric, mode]);
  const byKey = useMemo(() => new Map(shown.map((c) => [`${c.dayOfWeek}-${c.hour}`, c])), [shown]);

  const totalText = (t?: { dials: number; hits: number }) => {
    if (!t) return "-";
    if (mode === "count") return String(t.hits);
    return t.dials >= BEST_HOURS_MIN_DIALS ? fmtRate((t.hits / t.dials) * 100) : "-";
  };

  return (
    <section className="rounded-lg border border-border p-4" aria-label={title}>
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
        <h4 className="text-sm font-semibold text-foreground">{title}</h4>
        <span className="font-mono text-xs tabular-nums text-muted-foreground">{total} total</span>
      </div>
      {total === 0 ? (
        <p className="py-6 text-center text-sm text-muted-foreground">None in this range.</p>
      ) : (
        <TooltipProvider delayDuration={100}>
          <p className="mb-3 text-xs text-muted-foreground">
            Best:{" "}
            {best.length === 0
              ? "not enough dials in any hour yet"
              : best.map((s, i) => (
                  <span key={`${s.cell.dayOfWeek}-${s.cell.hour}`}>
                    {i > 0 ? " · " : ""}
                    <span className="font-medium text-foreground">
                      {BEST_HOURS_DAY_LABELS[s.cell.dayOfWeek]} {formatHour(s.cell.hour)}
                    </span>{" "}
                    ({mode === "count" ? s.value : `${fmtRate(s.value)} per 100`})
                  </span>
                ))}
          </p>
          <div className="overflow-x-auto">
            <div
              className="inline-grid min-w-full gap-[2px]"
              style={{ gridTemplateColumns: `40px repeat(${extent.hours.length}, minmax(34px, 1fr)) 44px` }}
            >
              <div />
              {extent.hours.map((h) => (
                <div key={h} className="text-center text-[10px] text-muted-foreground">
                  {formatHour(h)}
                </div>
              ))}
              <div className="text-center text-[10px] font-medium text-muted-foreground">{mode === "count" ? "Day" : "Day rate"}</div>

              {extent.days.map((dow) => (
                <Fragment key={dow}>
                  <div className="flex items-center text-xs font-medium text-muted-foreground">{BEST_HOURS_DAY_LABELS[dow]}</div>
                  {extent.hours.map((h) => {
                    const cell = byKey.get(`${dow}-${h}`);
                    const dials = cell?.dials ?? 0;
                    const hits = cell?.[metric] ?? 0;
                    const rate = cell ? ratePer100(cell, metric) : null;
                    const value = mode === "count" ? hits : rate ?? 0;
                    const counted = mode === "count" ? dials > 0 : rate != null;
                    const intensity = max > 0 ? value / max : 0;
                    return (
                      <Tooltip key={h}>
                        <TooltipTrigger asChild>
                          <div
                            className={cn(
                              "flex h-8 items-center justify-center rounded-sm border border-border font-mono text-[11px] tabular-nums",
                              intensity > 0.55 ? "font-semibold text-primary-foreground" : "text-foreground",
                              !counted && "text-muted-foreground/60",
                            )}
                            style={{
                              backgroundColor: intensity > 0 ? `hsl(var(--primary) / ${Math.max(0.1, intensity * 0.9)})` : "hsl(var(--muted) / 0.3)",
                            }}
                          >
                            {!counted ? "" : mode === "count" ? hits || "" : fmtRate(value)}
                          </div>
                        </TooltipTrigger>
                        <TooltipContent side="top" className="text-xs">
                          <div className="font-semibold">
                            {BEST_HOURS_DAY_LABELS[dow]} {formatHour(h)}
                          </div>
                          <div>
                            {hits} {unit}
                            {hits === 1 ? "" : "s"} from {dials} dial{dials === 1 ? "" : "s"}
                          </div>
                          <div className="text-muted-foreground">
                            {dials === 0
                              ? "No dials in this hour"
                              : dials < BEST_HOURS_MIN_DIALS
                                ? `Under ${BEST_HOURS_MIN_DIALS} dials: too few for a rate`
                                : `${fmtRate((hits / dials) * 100)} per 100 dials`}
                          </div>
                        </TooltipContent>
                      </Tooltip>
                    );
                  })}
                  <div className="flex items-center justify-center font-mono text-[11px] font-semibold tabular-nums text-foreground">
                    {totalText(totals.byDay.get(dow))}
                  </div>
                </Fragment>
              ))}

              <div className="flex items-center text-[10px] font-medium text-muted-foreground">{mode === "count" ? "Hour" : "Rate"}</div>
              {extent.hours.map((h) => (
                <div key={h} className="pt-1 text-center font-mono text-[11px] font-semibold tabular-nums text-foreground">
                  {totalText(totals.byHour.get(h))}
                </div>
              ))}
              <div />
            </div>
          </div>
        </TooltipProvider>
      )}
    </section>
  );
}
