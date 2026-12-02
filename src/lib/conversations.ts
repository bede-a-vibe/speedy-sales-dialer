/**
 * What counts as a conversation, everywhere in the app (2 Dec 2026): a call
 * with 2 minutes or more of talk time. It comes from the phone system, so it
 * needs nothing ticked by the rep and covers every past call. It replaced the
 * stage ticks (connection, problem, solution, commitment) reps used to set in
 * the dialer.
 */
export const CONVERSATION_MIN_TALK_SECONDS = 120;

export function isConversation(l: { dialpad_talk_time_seconds?: number | string | null }): boolean {
  return (Number(l.dialpad_talk_time_seconds) || 0) >= CONVERSATION_MIN_TALK_SECONDS;
}
