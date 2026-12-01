import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { melbourneDateKey } from "@/lib/salesCycle";
import { summariseVerbalSignedPaid, type VerbalSignedPaidRow, type WaitingDeal } from "@/lib/verbalSignedPaid";

const pct = (n: number, d: number) => (d > 0 ? `${Math.round((n / d) * 100)}%` : "—");
const days = (n: number | null) => (n == null ? "—" : `${n} day${n === 1 ? "" : "s"}`);
const money = (n: number) => `$${Math.round(n).toLocaleString("en-AU")}`;

function Step({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <div className="min-w-0 flex-1 rounded-md border border-border bg-background p-3">
      <p className="text-[10px] uppercase tracking-widest text-muted-foreground">{label}</p>
      <p className="mt-1 font-mono text-2xl font-bold text-foreground">{value}</p>
      <p className="mt-0.5 text-[11px] text-muted-foreground">{sub}</p>
    </div>
  );
}

function WaitingList({ title, empty, deals }: { title: string; empty: string; deals: WaitingDeal[] }) {
  return (
    <div className="min-w-0">
      <p className="text-xs font-semibold text-foreground">
        {title} <span className="font-mono font-normal text-muted-foreground">{deals.length}</span>
      </p>
      {deals.length === 0 ? (
        <p className="mt-1.5 text-xs text-muted-foreground">{empty}</p>
      ) : (
        <ul className="mt-1.5 divide-y divide-border">
          {deals.map((d) => (
            <li key={d.id} className="flex items-center gap-3 py-1.5 text-xs">
              <Link to={`/contacts/${d.contactId}`} className="min-w-0 flex-1 truncate font-medium text-foreground hover:text-primary hover:underline">
                {d.business}
              </Link>
              {d.mrr ? <span className="shrink-0 font-mono text-muted-foreground">{money(d.mrr)}/mo</span> : null}
              <span className={`shrink-0 font-mono ${(d.daysWaiting ?? 0) > 14 ? "text-amber-600" : "text-muted-foreground"}`}>
                {days(d.daysWaiting)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/**
 * Verbal → signed → paid for meetings held in the period. Managers only: the
 * payment ledger is hidden from reps, so for them "paid" would always read empty.
 */
export function VerbalSignedPaidCard({
  periodDays,
  closer,
  setter,
  source,
}: {
  periodDays: number;
  closer: string;
  setter: string;
  source: string;
}) {
  const { data: rows = [], isLoading, error } = useQuery({
    queryKey: ["verbal-signed-paid", periodDays],
    staleTime: 30_000,
    queryFn: async (): Promise<VerbalSignedPaidRow[]> => {
      const since = melbourneDateKey(new Date(Date.now() - periodDays * 86400_000).toISOString());
      // The view is newer than the generated types, so it is read untyped.
      const { data, error } = await supabase
        .from("v_verbal_signed_paid" as never)
        .select("*")
        .gte("meeting_date", since)
        .limit(2000);
      if (error) throw error;
      return (data ?? []) as unknown as VerbalSignedPaidRow[];
    },
  });

  const summary = useMemo(() => {
    const scoped = rows.filter(
      (r) =>
        (closer === "all" || r.assigned_user_id === closer) &&
        (setter === "all" || r.setter_user_id === setter) &&
        (source === "all" || (r.lead_source ?? "Unknown") === source),
    );
    return summariseVerbalSignedPaid(scoped, melbourneDateKey(new Date().toISOString())!);
  }, [rows, closer, setter, source]);

  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <p className="text-sm font-semibold text-foreground">Verbal to signed to paid</p>
      <p className="mt-0.5 text-xs text-muted-foreground">
        How many verbal yeses turn into a signed agreement, how many signed deals turn into a first payment, and how long each step takes.
      </p>
      {isLoading ? (
        <p className="mt-3 text-sm text-muted-foreground">Loading…</p>
      ) : error ? (
        <p className="mt-3 text-sm text-destructive">Could not load this. Try refreshing.</p>
      ) : (
        <>
          <div className="mt-3 flex flex-col items-stretch gap-2 md:flex-row md:items-center">
            <Step label="Verbal yes" value={String(summary.verbals)} sub={`${summary.waitingOnSignature.length} still waiting on a signature`} />
            <ArrowRight className="hidden h-4 w-4 shrink-0 text-muted-foreground md:block" />
            <Step
              label="Verbal to signed"
              value={pct(summary.verbalsSigned, summary.verbals)}
              sub={`${summary.verbalsSigned} of ${summary.verbals} signed · avg ${days(summary.avgDaysVerbalToSigned)}`}
            />
            <ArrowRight className="hidden h-4 w-4 shrink-0 text-muted-foreground md:block" />
            <Step
              label="Signed to paid"
              value={pct(summary.signedPaid, summary.signed)}
              sub={`${summary.signedPaid} of ${summary.signed} signed deals paid · avg ${days(summary.avgDaysSignedToPaid)}`}
            />
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <WaitingList title="Waiting on a signature" empty="No open verbals in this period." deals={summary.waitingOnSignature} />
            <WaitingList title="Signed, no payment recorded" empty="Every signed deal has a payment recorded." deals={summary.waitingOnPayment} />
          </div>
          <p className="mt-3 text-[11px] text-muted-foreground">
            Signed to paid counts every signed deal, including ones closed on the call with no verbal step. Paid is the first payment recorded on the Clients page.
          </p>
        </>
      )}
    </div>
  );
}
