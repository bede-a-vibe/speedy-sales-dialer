import type { Tables } from "@/integrations/supabase/types";
import { isConversation } from "@/lib/conversations";
import { ANSWERED_OUTCOMES, toDateKey } from "@/lib/reportMetrics";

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

/** Answered, then a conversation (2 minutes or more of talk time), then booked on the call. */
export type FunnelStageKey = "answered" | "conversation" | "booked";

export const FUNNEL_STAGE_LABELS: Record<FunnelStageKey, string> = {
  answered: "Answered",
  conversation: "Conversations (2 min+)",
  booked: "Booked on the call",
};

// ========== Exit reasons (historical) ==========
// Reps picked these per stage in the dialer until 2 Dec 2026. The picker is
// gone; the labels stay so older calls still read properly.


export type ExitStageKey =
  | "connection"
  | "problem"
  | "solution"
  | "commitment"
  | "booking";

export const EXIT_STAGE_LABELS: Record<ExitStageKey, string> = {
  connection: "Lost at Connection",
  problem: "Lost at Problem Awareness",
  solution: "Lost at Solution Awareness",
  commitment: "Lost at Verbal Commitment",
  booking: "Lost at Booking Ask",
};

export interface ExitReasonOption {
  value: string;
  label: string;
  description: string;
}

const STAGE_EXIT_REASONS_BASE: Record<ExitStageKey, ExitReasonOption[]> = {
  connection: [
    { value: "hung_up_immediately", label: "Hung up immediately", description: "Hung up before opener finished" },
    { value: "gatekeeper_block", label: "Gatekeeper block", description: "Gatekeeper refused transfer" },
    { value: "not_right_person", label: "Not the right person", description: "Wrong contact / DM unavailable" },
    { value: "wrong_number", label: "Wrong number", description: "Number invalid / wrong business" },
    { value: "aggressive_rejection", label: "Aggressive rejection", description: "Hostile / 'take me off your list'" },
  ],
  problem: [
    { value: "no_pain_acknowledged", label: "No pain acknowledged", description: "Prospect denies any problem exists" },
    { value: "status_quo_bias", label: "Status quo bias", description: "'Everything's fine as it is'" },
    { value: "deflected_questions", label: "Deflected questions", description: "Wouldn't engage with situation questions" },
    { value: "time_objection_early", label: "Early time objection", description: "'Not a good time' before pain surfaced" },
    { value: "defensive_posture", label: "Defensive posture", description: "Got guarded when probed" },
  ],
  solution: [
    { value: "pain_not_big_enough", label: "Pain not big enough", description: "Acknowledged issue but low urgency" },
    { value: "already_solving_it", label: "Already solving it", description: "Has internal/other solution in motion" },
    { value: "cant_see_consequence", label: "Can't see consequence", description: "Doesn't connect pain to business impact" },
    { value: "budget_concern_surfaced", label: "Budget concern surfaced", description: "Raised cost too early" },
    { value: "lost_emotional_engagement", label: "Lost emotional engagement", description: "Went cold mid-conversation" },
  ],
  commitment: [
    { value: "skepticism_of_solution", label: "Skepticism of solution", description: "Doesn't believe we can help" },
    { value: "competitor_loyalty", label: "Competitor loyalty", description: "Locked in with competitor" },
    { value: "needs_to_think", label: "Needs to think", description: "'Let me think about it'" },
    { value: "consult_partner", label: "Consult partner", description: "Needs to talk to spouse/partner/team" },
    { value: "price_objection", label: "Price objection", description: "Cost is the blocker" },
  ],
  booking: [
    { value: "calendar_conflict", label: "Calendar conflict", description: "Couldn't find suitable time" },
    { value: "wants_info_first", label: "Wants info first", description: "'Send me something to review'" },
    { value: "cold_feet", label: "Cold feet", description: "Pulled back at the ask" },
    { value: "reschedule_loop", label: "Reschedule loop", description: "Asked to call back later (vague)" },
    { value: "decision_maker_absent", label: "Decision maker absent", description: "Needs DM present for booking" },
  ],
};

const OTHER_OPTION: ExitReasonOption = { value: "other", label: "Other", description: "Use notes for detail" };

export const STAGE_EXIT_REASONS: Record<ExitStageKey, ExitReasonOption[]> = {
  connection: [...STAGE_EXIT_REASONS_BASE.connection, OTHER_OPTION],
  problem: [...STAGE_EXIT_REASONS_BASE.problem, OTHER_OPTION],
  solution: [...STAGE_EXIT_REASONS_BASE.solution, OTHER_OPTION],
  commitment: [...STAGE_EXIT_REASONS_BASE.commitment, OTHER_OPTION],
  booking: [...STAGE_EXIT_REASONS_BASE.booking, OTHER_OPTION],
};

export function getExitReasonLabel(stage: ExitStageKey, value: string | null | undefined): string {
  if (!value) return "—";
  const opt = STAGE_EXIT_REASONS[stage].find((o) => o.value === value);
  return opt?.label ?? value;
}

export interface FunnelStageMetric {
  key: FunnelStageKey;
  label: string;
  count: number;
  pctOfTop: number;
  dropFromPrev: number;
}

export interface FunnelMetrics {
  stages: FunnelStageMetric[];
  /** Answered calls: the top of the funnel. */
  totalTracked: number;
  totalBooked: number;
}

function dateInRange(iso: string, from?: string, to?: string) {
  if (!from && !to) return true;
  // Local (Melbourne) date, same as reportMetrics.isInDateRange. iso.slice(0, 10) is the
  // UTC date and dropped everything before 11am AEDT on the start day.
  const d = toDateKey(iso);
  if (from && d < from) return false;
  if (to && d > to) return false;
  return true;
}

export function filterFunnelLogs(
  logs: CallLogRow[],
  opts: { from?: string; to?: string; repUserId?: string },
) {
  return logs.filter((l) => {
    if (!dateInRange(l.created_at, opts.from, opts.to)) return false;
    if (opts.repUserId && l.user_id !== opts.repUserId) return false;
    return true;
  });
}

export function computeFunnel(logs: CallLogRow[]): FunnelMetrics {
  let answered = 0, conversations = 0, booked = 0;
  for (const l of logs) {
    if (ANSWERED_OUTCOMES.has(l.outcome as never)) answered += 1;
    if (isConversation(l)) conversations += 1;
    if (l.outcome === "booked") booked += 1;
  }
  const top = answered || 1;
  const pctOfTop = (n: number) => Math.round((n / top) * 100);
  // A booking on a call under 2 minutes is rare but possible, so a drop never goes negative.
  const drop = (prev: number, n: number) => (prev ? Math.max(0, Math.round(((prev - n) / prev) * 100)) : 0);
  const stages: FunnelStageMetric[] = [
    { key: "answered", label: FUNNEL_STAGE_LABELS.answered, count: answered, pctOfTop: 100, dropFromPrev: 0 },
    { key: "conversation", label: FUNNEL_STAGE_LABELS.conversation, count: conversations, pctOfTop: pctOfTop(conversations), dropFromPrev: drop(answered, conversations) },
    { key: "booked", label: FUNNEL_STAGE_LABELS.booked, count: booked, pctOfTop: pctOfTop(booked), dropFromPrev: drop(conversations, booked) },
  ];
  return { stages, totalTracked: answered, totalBooked: booked };
}

export interface OpenerMetric {
  openerId: string;
  used: number;
  conversations: number;
  bookings: number;
  usedToConversationPct: number;
  conversationToBookingPct: number;
  overallPct: number;
}

export function computeOpenerMetrics(
  logs: CallLogRow[],
  openerNames: Map<string, string>,
): Array<OpenerMetric & { name: string }> {
  const grouped = new Map<string, CallLogRow[]>();
  for (const l of logs) {
    if (!l.opener_used_id) continue;
    const arr = grouped.get(l.opener_used_id) ?? [];
    arr.push(l);
    grouped.set(l.opener_used_id, arr);
  }

  const out: Array<OpenerMetric & { name: string }> = [];
  for (const [openerId, group] of grouped) {
    const used = group.length;
    const conversations = group.filter(isConversation).length;
    const bookings = group.filter((l) => l.outcome === "booked").length;
    out.push({
      openerId,
      name: openerNames.get(openerId) ?? "Unknown opener",
      used,
      conversations,
      bookings,
      usedToConversationPct: used ? Math.round((conversations / used) * 100) : 0,
      conversationToBookingPct: conversations ? Math.round((bookings / conversations) * 100) : 0,
      overallPct: used ? Math.round((bookings / used) * 100) : 0,
    });
  }
  return out.sort((a, b) => b.used - a.used);
}
