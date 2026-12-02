import { useMemo } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useCallOpeners } from "@/hooks/useCallOpeners";
import { computeFunnel, computeOpenerMetrics, filterFunnelLogs } from "@/lib/funnelMetrics";
import { PhoneOff } from "lucide-react";
import type { Tables } from "@/integrations/supabase/types";

type CallLogRow = Pick<
  Tables<"call_logs">,
  | "id"
  | "user_id"
  | "outcome"
  | "created_at"
  | "dialpad_talk_time_seconds"
  | "opener_used_id"
  | "exit_reason_connection"
  | "exit_reason_problem"
  | "exit_reason_solution"
  | "exit_reason_commitment"
  | "exit_reason_booking"
>;

interface Props {
  callLogs: CallLogRow[];
  from?: string;
  to?: string;
  repUserId?: string;
}

export function ConversationFunnelPanel({ callLogs, from, to, repUserId }: Props) {
  const { data: openers = [] } = useCallOpeners(true);

  const filtered = useMemo(() => filterFunnelLogs(callLogs, { from, to, repUserId }), [callLogs, from, to, repUserId]);

  const funnel = useMemo(() => computeFunnel(filtered), [filtered]);

  const openerNames = useMemo(() => {
    const map = new Map<string, string>();
    openers.forEach((o) => map.set(o.id, o.name));
    return map;
  }, [openers]);

  const openerMetrics = useMemo(() => computeOpenerMetrics(filtered, openerNames), [filtered, openerNames]);
  const hangUpTrend = useMemo(() => {
    const counts = new Map<string, number>();
    for (const log of filtered) {
      if (log.exit_reason_connection !== "hung_up_immediately") continue;
      const d = new Date(log.created_at);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }
    const rows = Array.from(counts.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([date, count]) => ({ date, count }));
    const total = rows.reduce((s, r) => s + r.count, 0);
    const max = rows.reduce((m, r) => Math.max(m, r.count), 0);
    return { rows, total, max };
  }, [filtered]);

  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-border bg-background p-4">
        <h3 className="text-[10px] uppercase tracking-widest text-muted-foreground">Conversation Funnel</h3>
        <p className="mt-1 text-xs text-muted-foreground">Answered calls, the ones that became a conversation (2 minutes or more of talk time), and the ones booked on the call. Nothing here is ticked by the rep.</p>
        <div className="mt-4 space-y-2">
          {funnel.stages.map((s, i) => (
            <div key={s.key} className="flex items-center gap-3">
              <div className="w-44 text-sm text-foreground">{s.label}</div>
              <div className="flex-1">
                <div className="relative h-6 rounded-md bg-muted overflow-hidden">
                  <div
                    className="absolute inset-y-0 left-0 bg-primary/80"
                    style={{ width: `${Math.max(s.pctOfTop, 0)}%` }}
                  />
                </div>
              </div>
              <div className="w-16 text-right font-mono text-sm text-foreground">{s.count}</div>
              <div className="w-14 text-right font-mono text-sm text-muted-foreground">{s.pctOfTop}%</div>
              <div className="w-20 text-right font-mono text-xs text-destructive">
                {i === 0 ? "" : `-${s.dropFromPrev}%`}
              </div>
            </div>
          ))}
        </div>
        {funnel.totalTracked === 0 && (
          <p className="mt-3 text-xs text-muted-foreground">No answered calls in this range.</p>
        )}
      </div>

      <div className="rounded-lg border border-border bg-background p-4">
        <h3 className="text-[10px] uppercase tracking-widest text-muted-foreground">Opener Performance</h3>
        <p className="mt-1 text-xs text-muted-foreground">Compare openers by how many calls became a conversation (2 min+) and a booking.</p>
        <div className="mt-3">
          {openerMetrics.length === 0 ? (
            <p className="text-sm text-muted-foreground">No opener attribution yet.</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Opener</TableHead>
                  <TableHead className="text-right">Used</TableHead>
                  <TableHead className="text-right">Conversations</TableHead>
                  <TableHead className="text-right">Used → Conversation</TableHead>
                  <TableHead className="text-right">Conversation → Booking</TableHead>
                  <TableHead className="text-right">Overall %</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {openerMetrics.map((m) => (
                  <TableRow key={m.openerId}>
                    <TableCell className="font-medium">{m.name}</TableCell>
                    <TableCell className="text-right font-mono">{m.used}</TableCell>
                    <TableCell className="text-right font-mono">{m.conversations}</TableCell>
                    <TableCell className="text-right font-mono">{m.usedToConversationPct}%</TableCell>
                    <TableCell className="text-right font-mono">{m.conversationToBookingPct}%</TableCell>
                    <TableCell className="text-right font-mono font-semibold">{m.overallPct}%</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </div>
      </div>

      {hangUpTrend.total > 0 && (
        <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-4">
          <div className="flex items-baseline justify-between gap-3">
            <div className="flex items-center gap-2">
              <PhoneOff className="h-4 w-4 text-destructive" />
              <h4 className="text-[10px] uppercase tracking-widest text-destructive">Immediate Hang-Up Trend</h4>
            </div>
            <span className="font-mono text-xs text-muted-foreground">
              <span className="font-semibold text-foreground">{hangUpTrend.total}</span> total · peak {hangUpTrend.max}/day
            </span>
          </div>
          <div className="mt-3 flex h-12 items-end gap-1">
            {hangUpTrend.rows.map((r) => (
              <div
                key={r.date}
                title={`${r.date}: ${r.count}`}
                className="flex-1 min-w-[6px] rounded-t bg-destructive/70"
                style={{ height: `${hangUpTrend.max > 0 ? Math.max(8, (r.count / hangUpTrend.max) * 100) : 0}%` }}
              />
            ))}
          </div>
          <p className="mt-2 text-[10px] text-muted-foreground">
            Daily counts of calls tagged as "hung up before opener finished". Spikes often signal opener / list quality issues.
          </p>
        </div>
      )}
    </div>
  );
}
