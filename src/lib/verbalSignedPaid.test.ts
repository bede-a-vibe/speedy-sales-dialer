import { describe, expect, it } from "vitest";
import { summariseVerbalSignedPaid, type VerbalSignedPaidRow } from "./verbalSignedPaid";

const row = (over: Partial<VerbalSignedPaidRow>): VerbalSignedPaidRow => ({
  pipeline_item_id: over.business_name ?? "id",
  contact_id: "c",
  business_name: "Biz",
  assigned_user_id: "closer",
  setter_user_id: "setter",
  lead_source: "Cold call",
  outcome: "showed_closed",
  meeting_date: null,
  verbal_date: null,
  signed_date: null,
  paid_date: null,
  mrr: null,
  days_verbal_to_signed: null,
  days_signed_to_paid: null,
  ...over,
});

describe("summariseVerbalSignedPaid", () => {
  const rows = [
    // Verbal 1 Dec, signed 2 Dec, not paid yet.
    row({ business_name: "Dvine", verbal_date: "2026-12-01", signed_date: "2026-12-02", days_verbal_to_signed: 1, mrr: 2000 }),
    // Verbal 11 Nov, signed 30 Nov, paid 3 Dec.
    row({ business_name: "Valley", verbal_date: "2026-11-11", signed_date: "2026-11-30", paid_date: "2026-12-03", days_verbal_to_signed: 19, days_signed_to_paid: 3 }),
    // Closed on the call: no verbal step, paid next day.
    row({ business_name: "Ozelect", signed_date: "2026-11-18", paid_date: "2026-11-19", days_signed_to_paid: 1 }),
    // Still a verbal.
    row({ business_name: "Nesco", outcome: "showed_verbal_commitment", verbal_date: "2026-11-16", mrr: 5000 }),
    row({ business_name: "Normak", outcome: "showed_verbal_commitment", verbal_date: "2026-11-19" }),
  ];
  const s = summariseVerbalSignedPaid(rows, "2026-12-02");

  it("counts verbals and how many signed", () => {
    expect(s.verbals).toBe(4);
    expect(s.verbalsSigned).toBe(2);
    expect(s.avgDaysVerbalToSigned).toBe(10);
  });

  it("counts every signed deal for signed to paid, including same-call closes", () => {
    expect(s.signed).toBe(3);
    expect(s.signedPaid).toBe(2);
    expect(s.avgDaysSignedToPaid).toBe(2);
  });

  it("lists open verbals longest wait first", () => {
    expect(s.waitingOnSignature.map((w) => w.business)).toEqual(["Nesco", "Normak"]);
    expect(s.waitingOnSignature[0].daysWaiting).toBe(16);
    expect(s.waitingOnSignature[0].mrr).toBe(5000);
  });

  it("lists signed deals with no payment", () => {
    expect(s.waitingOnPayment.map((w) => w.business)).toEqual(["Dvine"]);
    expect(s.waitingOnPayment[0].daysWaiting).toBe(0);
  });

  it("handles no rows", () => {
    const empty = summariseVerbalSignedPaid([], "2026-12-02");
    expect(empty.verbals).toBe(0);
    expect(empty.avgDaysVerbalToSigned).toBeNull();
    expect(empty.waitingOnPayment).toEqual([]);
  });
});
