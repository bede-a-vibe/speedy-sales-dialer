/**
 * Verbal → signed → paid maths for the Close tracking tab.
 *
 * Rows come from the v_verbal_signed_paid view, one per booked meeting that
 * reached a verbal yes or a close:
 *   verbal = pipeline_items.verbal_at (stamped the first time the outcome
 *            becomes "verbal commitment", kept after the deal closes)
 *   signed = closed_at on a showed_closed meeting
 *   paid   = the first client_deal_payments.paid_on for the contact
 * All dates are Melbourne calendar days.
 */
import { averageDays, cycleDays } from "./salesCycle";

export type VerbalSignedPaidRow = {
  pipeline_item_id: string;
  contact_id: string;
  business_name: string | null;
  assigned_user_id: string | null;
  setter_user_id: string | null;
  lead_source: string | null;
  outcome: string | null;
  meeting_date: string | null;
  verbal_date: string | null;
  signed_date: string | null;
  paid_date: string | null;
  mrr: number | null;
  days_verbal_to_signed: number | null;
  days_signed_to_paid: number | null;
};

export type WaitingDeal = {
  id: string;
  contactId: string;
  business: string;
  since: string;
  daysWaiting: number | null;
  mrr: number | null;
};

export type VerbalSignedPaidSummary = {
  /** Meetings that reached a verbal yes. */
  verbals: number;
  /** Of those, how many went on to sign. */
  verbalsSigned: number;
  avgDaysVerbalToSigned: number | null;
  /** Every signed deal, including ones closed on the call with no verbal step. */
  signed: number;
  signedPaid: number;
  avgDaysSignedToPaid: number | null;
  /** Verbal yes, nothing signed yet. Longest wait first. */
  waitingOnSignature: WaitingDeal[];
  /** Signed, no payment recorded yet. Longest wait first. */
  waitingOnPayment: WaitingDeal[];
};

const byLongestWait = (a: WaitingDeal, b: WaitingDeal) => a.since.localeCompare(b.since);

export function summariseVerbalSignedPaid(rows: VerbalSignedPaidRow[], today: string): VerbalSignedPaidSummary {
  const verbals = rows.filter((r) => r.verbal_date);
  const verbalsSigned = verbals.filter((r) => r.signed_date);
  const signed = rows.filter((r) => r.signed_date);
  const signedPaid = signed.filter((r) => r.paid_date);

  const waiting = (r: VerbalSignedPaidRow, since: string): WaitingDeal => ({
    id: r.pipeline_item_id,
    contactId: r.contact_id,
    business: r.business_name?.trim() || "Unknown business",
    since,
    daysWaiting: cycleDays(since, today),
    mrr: r.mrr,
  });

  return {
    verbals: verbals.length,
    verbalsSigned: verbalsSigned.length,
    avgDaysVerbalToSigned: averageDays(verbalsSigned.map((r) => r.days_verbal_to_signed)),
    signed: signed.length,
    signedPaid: signedPaid.length,
    avgDaysSignedToPaid: averageDays(signedPaid.map((r) => r.days_signed_to_paid)),
    waitingOnSignature: verbals
      .filter((r) => !r.signed_date)
      .map((r) => waiting(r, r.verbal_date!))
      .sort(byLongestWait),
    waitingOnPayment: signed
      .filter((r) => !r.paid_date)
      .map((r) => waiting(r, r.signed_date!))
      .sort(byLongestWait),
  };
}
