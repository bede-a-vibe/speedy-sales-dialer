import { useEffect, useMemo, useState } from "react";
import { RotateCcw, Target } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRampBands, useSaveRampBands, useTeamTargets } from "@/hooks/useKpiSettings";
import { useIsAdmin } from "@/hooks/useUserRole";
import type { RampBand } from "@/lib/kpiStandards";
import { DEFAULT_CONFIG, bandTargets, targetsFor, type BandTargets } from "@/lib/teamTargets";

// What you set: how much of the full target applies while a rep is that new.
const FIELDS = [
  { key: "hoursShare", label: "Hours", hint: "% of the full productive hours a day" },
  { key: "bookingShare", label: "Bookings", hint: "% of the full bookings per pick-up" },
  { key: "showShare", label: "Show rate", hint: "% of the full show rates" },
  { key: "passShare", label: "Pass mark", hint: "minimum bookings per hour to pass, as a % of this band's own bookings per hour" },
] as const;
type ShareKey = (typeof FIELDS)[number]["key"];
type Row = Record<ShareKey, string>;

// What gets built from it, live as you type, down the same funnel as Set targets on Team KPIs.
const BUILT: { label: string; value: (t: BandTargets) => number | null; suffix?: string }[] = [
  { label: "Productive hrs / day", value: (t) => t.hours },
  { label: "Dials / day", value: (t) => t.dials },
  { label: "Meetings set / day", value: (t) => t.sets },
  { label: "Bookings / productive hr", value: (t) => t.booksPerHour },
  { label: "Min to pass / hr", value: (t) => t.minToPass },
  { label: "Show rate", value: (t) => t.showRate, suffix: "%" },
  { label: "Showed / day", value: (t) => t.showed },
  { label: "Closes / day", value: (t) => t.closed },
];

const num = (v: string) => (v.trim() === "" || Number.isNaN(Number(v)) ? null : Number(v));

/**
 * Admin-only editor for the tenure ramp. A band is not a second set of
 * targets: it is a share of the full targets set on Team KPIs, so the two
 * screens always agree. The built columns here use the Setter (role) targets;
 * each rep's own card uses their own.
 */
export function RampTargetsEditor() {
  const isAdmin = useIsAdmin();
  const { data } = useRampBands();
  const { data: teamCfg = DEFAULT_CONFIG } = useTeamTargets();
  const save = useSaveRampBands();
  const [rows, setRows] = useState<Record<string, Row>>({});

  useEffect(() => {
    if (!data) return;
    setRows(Object.fromEntries(data.bands.map((b) => [b.label,
      Object.fromEntries(FIELDS.map((f) => [f.key, b[f.key] == null ? "" : String(b[f.key])])) as Row])));
  }, [data]);

  // The setter role's full targets, with nobody's personal overrides.
  const full = useMemo(() => targetsFor({ ...teamCfg, userRole: {}, users: {} }, "").t, [teamCfg]);

  const onSave = async () => {
    const out: Record<string, Pick<RampBand, ShareKey>> = {};
    for (const [label, r] of Object.entries(rows)) {
      out[label] = { hoursShare: num(r.hoursShare) ?? 100, bookingShare: num(r.bookingShare), showShare: num(r.showShare), passShare: num(r.passShare) };
    }
    try { await save.mutateAsync(out); toast.success("Targets saved"); }
    catch (e) { toast.error(e instanceof Error ? e.message : "Couldn't save targets"); }
  };
  const onReset = async () => {
    if (!confirm("Reset every tenure share back to the standard figures?")) return;
    try { await save.mutateAsync(null); toast.success("Targets reset to standard"); }
    catch (e) { toast.error(e instanceof Error ? e.message : "Couldn't reset"); }
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base">
          <Target className="h-5 w-5 text-primary" /> Tenure ramp{data?.customised ? " (custom)" : ""}
        </CardTitle>
        <CardDescription>
          How much of the full target a rep carries while they are new. Type the shares; every number marked built comes from the
          targets set on Team KPIs, run down the same funnel, so the two screens always agree. Day 91+ at 100% is the full target.
          The built columns here use the Setter (role) targets; each rep's card uses their own. Leave a share blank for no target.
          {isAdmin ? "" : " Only admins can change these."}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-muted-foreground">
                <th className="py-2 pr-3 font-medium">Tenure</th>
                {FIELDS.map((f) => <th key={f.key} className="py-2 pr-3 font-medium" title={f.hint}>{f.label}<span className="block font-normal">% of full</span></th>)}
                {BUILT.map((b) => <th key={b.label} className="py-2 pr-3 font-medium">{b.label}<span className="block font-normal">built</span></th>)}
              </tr>
            </thead>
            <tbody>
              {(data?.bands ?? []).filter((b) => rows[b.label]).map((b) => {
                const r = rows[b.label];
                const built = bandTargets(full, { ...b, hoursShare: num(r.hoursShare) ?? 100, bookingShare: num(r.bookingShare), showShare: num(r.showShare), passShare: num(r.passShare) });
                return (
                  <tr key={b.label} className="border-t border-border">
                    <td className="py-2 pr-3 font-medium whitespace-nowrap">{b.label}</td>
                    {FIELDS.map((f) => (
                      <td key={f.key} className="py-2 pr-3">
                        {isAdmin ? (
                          <Input type="number" step="1" inputMode="decimal" className="h-8 w-20 font-mono" value={r[f.key]} aria-label={`${b.label} ${f.label} share`}
                            onChange={(e) => setRows((s) => ({ ...s, [b.label]: { ...s[b.label], [f.key]: e.target.value } }))} />
                        ) : <span className="font-mono">{r[f.key] ? `${r[f.key]}%` : "—"}</span>}
                      </td>
                    ))}
                    {BUILT.map((col) => {
                      const v = col.value(built);
                      return <td key={col.label} className="py-2 pr-3 font-mono text-muted-foreground">{v == null ? "—" : `${v}${col.suffix ?? ""}`}</td>;
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {isAdmin && (
          <div className="flex justify-between gap-2">
            <Button variant="ghost" onClick={onReset} disabled={save.isPending}>
              <RotateCcw className="mr-1 h-4 w-4" /> Reset to defaults
            </Button>
            <Button onClick={onSave} disabled={save.isPending}>{save.isPending ? "Saving…" : "Save ramp"}</Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
