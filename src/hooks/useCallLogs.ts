import { useCallback, useEffect } from "react";
import { useInfiniteQuery, useMutation, useQuery, useQueryClient, type QueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";

export type CallLog = Tables<"call_logs">;
type CallLogWithContact = CallLog & { contacts?: Tables<"contacts"> | null };

const CONTACT_CALL_LOGS_PAGE_SIZE = 5;
const CALL_LOGS_CACHE_LIMIT = 500;
const BATCH_SIZE = 1000;

type ContactCallLogsPage = {
  items: CallLog[];
  totalCount: number;
  hasMore: boolean;
  nextPage: number;
};

export const getContactCallLogsQueryKey = (contactId?: string, pageSize = CONTACT_CALL_LOGS_PAGE_SIZE) => ["contact-call-logs", contactId, pageSize] as const;

function getLocalDayKey(date: Date = new Date()) {
  const localDate = new Date(date);
  localDate.setHours(0, 0, 0, 0);
  return localDate.toISOString().slice(0, 10);
}

function injectCallLogIntoCache(queryClient: QueryClient, callLog: CallLogWithContact) {
  queryClient.setQueryData<CallLogWithContact[]>(["call-logs"], (current = []) => {
    const next = [callLog, ...current.filter((item) => item.id !== callLog.id)];

    return next
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
      .slice(0, CALL_LOGS_CACHE_LIMIT);
  });

  if (getLocalDayKey(new Date(callLog.created_at)) === getLocalDayKey()) {
    queryClient.setQueryData<number>(["today-call-count", callLog.user_id, getLocalDayKey()], (current = 0) => current + 1);
  }
}

async function fetchContactCallLogsPage(contactId?: string, pageSize = CONTACT_CALL_LOGS_PAGE_SIZE, pageParam = 0) {
  if (!contactId) {
    return { items: [], totalCount: 0, hasMore: false, nextPage: pageParam + 1 } satisfies ContactCallLogsPage;
  }

  const from = pageParam * pageSize;
  const to = from + pageSize - 1;

  const { data, error, count } = await supabase
    .from("call_logs")
    .select("*", { count: "exact" })
    .eq("contact_id", contactId)
    .order("created_at", { ascending: false })
    .range(from, to);

  if (error) throw error;

  const items = (data ?? []) as CallLog[];
  const totalCount = count ?? items.length;

  return {
    items,
    totalCount,
    hasMore: from + items.length < totalCount,
    nextPage: pageParam + 1,
  } satisfies ContactCallLogsPage;
}

export async function prefetchContactCallLogs(queryClient: QueryClient, contactId?: string, pageSize = CONTACT_CALL_LOGS_PAGE_SIZE) {
  if (!contactId) return;

  await queryClient.prefetchInfiniteQuery({
    queryKey: getContactCallLogsQueryKey(contactId, pageSize),
    queryFn: ({ pageParam }) => fetchContactCallLogsPage(contactId, pageSize, Number(pageParam ?? 0)),
    initialPageParam: 0,
    getNextPageParam: (lastPage) => (lastPage.hasMore ? lastPage.nextPage : undefined),
    staleTime: 15_000,
  });
}

export type WeeklyRepStats = { userId: string; name: string; calls: number; booked: number };

/** Monday 00:00 to Sunday 23:59:59 of the current week, local time. */
export function currentWeekRange(now = new Date()) {
  const day = now.getDay(); // 0=Sun … 6=Sat
  const diffToMonday = day === 0 ? -6 : 1 - day;
  const monday = new Date(now);
  monday.setDate(now.getDate() + diffToMonday);
  monday.setHours(0, 0, 0, 0);

  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);
  sunday.setHours(23, 59, 59, 999);

  return { monday, sunday };
}

/**
 * Per-rep calls and booked calls for the current week, for the Team Leaderboard.
 *
 * Calls are counted by the database (one count per rep), never by pulling rows:
 * a row fetch is capped at 1,000 and the team passes that by Tuesday, which
 * made the board show only the latest 1,000 calls. Booked calls are few, and
 * are still read in pages so no cap can cut them off either.
 */
export async function fetchWeeklyRepStats(fromISO: string, toISO: string): Promise<WeeklyRepStats[]> {
  const { data: profiles, error: profilesError } = await supabase
    .from("profiles")
    .select("user_id, display_name")
    .order("user_id");
  if (profilesError) throw profilesError;

  const bookedByUser = new Map<string, number>();
  for (let from = 0; ; from += BATCH_SIZE) {
    const { data, error } = await supabase
      .from("call_logs")
      .select("id, user_id")
      .eq("outcome", "booked")
      .gte("created_at", fromISO)
      .lte("created_at", toISO)
      .order("created_at", { ascending: false })
      .order("id", { ascending: false })
      .range(from, from + BATCH_SIZE - 1);
    if (error) throw error;
    for (const row of data ?? []) bookedByUser.set(row.user_id, (bookedByUser.get(row.user_id) ?? 0) + 1);
    if (!data || data.length < BATCH_SIZE) break;
  }

  const rows = await Promise.all(
    (profiles ?? []).map(async (profile) => {
      const { count, error } = await supabase
        .from("call_logs")
        .select("id", { count: "exact", head: true })
        .eq("user_id", profile.user_id)
        .gte("created_at", fromISO)
        .lte("created_at", toISO);
      if (error) throw error;
      return {
        userId: profile.user_id,
        name: profile.display_name || "Unknown",
        calls: count ?? 0,
        booked: bookedByUser.get(profile.user_id) ?? 0,
      };
    }),
  );

  return rows.filter((row) => row.calls > 0);
}

export function useWeeklyRepStats() {
  const queryClient = useQueryClient();
  const { monday, sunday } = currentWeekRange();
  const mondayISO = monday.toISOString();
  const sundayISO = sunday.toISOString();

  useEffect(() => {
    const channel = supabase
      .channel("weekly-call-logs-realtime")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "call_logs" },
        () => {
          queryClient.invalidateQueries({ queryKey: ["weekly-call-logs"] });
        },
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [queryClient]);

  return useQuery({
    queryKey: ["weekly-call-logs", mondayISO.slice(0, 10)],
    queryFn: () => fetchWeeklyRepStats(mondayISO, sundayISO),
    refetchInterval: 30_000,
  });
}

export function useTodayCallCount(userId?: string) {
  const today = new Date();
  const startOfDay = new Date(today);
  startOfDay.setHours(0, 0, 0, 0);
  const endOfDay = new Date(today);
  endOfDay.setHours(23, 59, 59, 999);

  return useQuery({
    queryKey: ["today-call-count", userId, startOfDay.toISOString().slice(0, 10)],
    queryFn: async () => {
      if (!userId) return 0;

      const { count, error } = await supabase
        .from("call_logs")
        .select("id", { count: "exact", head: true })
        .eq("user_id", userId)
        .gte("created_at", startOfDay.toISOString())
        .lte("created_at", endOfDay.toISOString());

      if (error) throw error;
      return count ?? 0;
    },
    enabled: !!userId,
    refetchInterval: 15_000,
  });
}

export function useContactCallLogs(contactId?: string, pageSize = CONTACT_CALL_LOGS_PAGE_SIZE, enabled = true) {
  return useInfiniteQuery({
    queryKey: getContactCallLogsQueryKey(contactId, pageSize),
    initialPageParam: 0,
    queryFn: ({ pageParam }) => fetchContactCallLogsPage(contactId, pageSize, Number(pageParam ?? 0)),
    getNextPageParam: (lastPage) => (lastPage.hasMore ? lastPage.nextPage : undefined),
    enabled: !!contactId && enabled,
    refetchInterval: contactId && enabled ? 15_000 : false,
  });
}

/**
 * Batched fetching — loops in 1000-row pages to avoid Supabase's silent 1000-row cap.
 */
/**
 * Returns the user's local timezone offset as a string like "+10:00" or "-05:00".
 */
function getLocalTimezoneOffset(): string {
  const offset = new Date().getTimezoneOffset(); // minutes, positive = behind UTC
  const sign = offset <= 0 ? "+" : "-";
  const abs = Math.abs(offset);
  const hours = String(Math.floor(abs / 60)).padStart(2, "0");
  const mins = String(abs % 60).padStart(2, "0");
  return `${sign}${hours}:${mins}`;
}

/**
 * Converts a local date string like "2026-03-26" into a UTC ISO timestamp
 * representing the start of that day in the user's local timezone.
 */
function localDateToUtcStart(dateStr: string): string {
  const d = new Date(`${dateStr}T00:00:00`);
  return d.toISOString();
}

/**
 * Converts a local date string like "2026-03-26" into a UTC ISO timestamp
 * representing the end of that day in the user's local timezone.
 */
function localDateToUtcEnd(dateStr: string): string {
  const d = new Date(`${dateStr}T23:59:59.999`);
  return d.toISOString();
}

/**
 * Columns the reports read. The text columns (dialpad_transcript,
 * dialpad_summary, notes, exit_reason_notes) are ~95% of call_logs bytes and no
 * report uses them, so they stay on the server. Contact detail and the notes
 * panels use their own hooks with the full row.
 */
const RANGE_LOG_COLUMNS = [
  "id", "contact_id", "user_id", "outcome", "follow_up_date", "created_at",
  "dialpad_call_id", "transcript_synced_at", "dialpad_talk_time_seconds", "dialpad_total_duration_seconds",
  "reached_connection", "reached_problem_awareness", "reached_solution_awareness", "reached_commitment",
  "opener_used_id", "drop_off_reason",
  "exit_reason_connection", "exit_reason_problem", "exit_reason_solution", "exit_reason_commitment", "exit_reason_booking",
].join(", ");
const RANGE_CONTACT_COLUMNS =
  "contacts(business_name, industry, trade_type, state, business_size, work_type, prospect_tier, buying_signal_strength, phone_type, has_google_ads, has_facebook_ads, dm_phone, gbp_rating, review_count)";

const COMPACT_LOG_FIELDS = [
  "id", "contact_id", "user_id", "outcome", "follow_up_date", "created_at",
  "dialpad_call_id", "transcript_synced_at", "dialpad_talk_time_seconds", "dialpad_total_duration_seconds",
  "reached_connection", "reached_problem_awareness", "reached_solution_awareness", "reached_commitment",
  "opener_used_id", "drop_off_reason",
  "exit_reason_connection", "exit_reason_problem", "exit_reason_solution", "exit_reason_commitment", "exit_reason_booking",
] as const;
const COMPACT_CONTACT_FIELDS = [
  "business_name", "industry", "trade_type", "state", "business_size", "work_type", "prospect_tier",
  "buying_signal_strength", "phone_type", "has_google_ads", "has_facebook_ads", "dm_phone", "gbp_rating", "review_count",
] as const;
export type CompactCallLogs = { rows: unknown[][]; contacts: Record<string, unknown[]> };

/** Rebuild get_call_logs_compact output into the row shape the select() path returns. Field order must match the SQL. */
export function expandCompactCallLogs(data: CompactCallLogs): any[] {
  const contacts = new Map<string, Record<string, unknown>>();
  for (const [id, values] of Object.entries(data.contacts ?? {})) {
    const c: Record<string, unknown> = {};
    COMPACT_CONTACT_FIELDS.forEach((f, i) => { c[f] = values[i] ?? null; });
    contacts.set(id, c);
  }
  return (data.rows ?? []).map((values) => {
    const row: Record<string, unknown> = {};
    COMPACT_LOG_FIELDS.forEach((f, i) => { row[f] = values[i] ?? null; });
    row.contacts = contacts.get(row.contact_id as string) ?? null;
    return row;
  });
}

function rangeDays(from?: string, to?: string) {
  if (!from) return Infinity;
  const end = to ? new Date(`${to}T00:00:00`) : new Date();
  return (end.getTime() - new Date(`${from}T00:00:00`).getTime()) / 86_400_000;
}

/** A wider date range to load once and slice, so several cards on one page share a fetch. */
export interface SharedRange {
  from: string;
  to: string;
}

/** Keep only the call logs inside [from, to] (local days): the same bounds the server filter uses. */
export function sliceCallLogsToRange<T extends { created_at: string }>(rows: T[], from?: string, to?: string): T[] {
  const lo = from ? Date.parse(localDateToUtcStart(from)) : -Infinity;
  const hi = to ? Date.parse(localDateToUtcEnd(to)) : Infinity;
  return rows.filter((r) => {
    const t = Date.parse(r.created_at);
    return t >= lo && t <= hi;
  });
}

/**
 * Call logs for a date range. With `within`, the wider range is fetched once
 * (shared by every card that passes the same window) and sliced to [from, to]
 * here, which gives exactly the rows a fetch of [from, to] would.
 */
export function useCallLogsByDateRange(from?: string, to?: string, within?: SharedRange) {
  const fetchFrom = within ? within.from : from;
  const fetchTo = within ? within.to : to;
  const slice = useCallback((rows: Awaited<ReturnType<typeof fetchCallLogsRange>>) => sliceCallLogsToRange(rows, from, to), [from, to]);
  return useQuery({
    queryKey: ["call-logs-range", fetchFrom, fetchTo],
    queryFn: () => fetchCallLogsRange(fetchFrom, fetchTo),
    select: within ? slice : undefined,
    enabled: true,
    // Long ranges are thousands of rows; re-pulling them every minute kept
    // the database busy. Live refresh stays at 1 min for ranges up to a month.
    refetchInterval: rangeDays(from, to) > 31 ? 10 * 60_000 : 60_000,
  });
}

async function fetchCallLogsRange(from?: string, to?: string) {
      const utcFrom = from ? localDateToUtcStart(from) : undefined;
      const utcTo = to ? localDateToUtcEnd(to) : undefined;

      // Keyset paging: each page asks for rows older than the last one seen.
      // Offset paging made Postgres sort the whole range and scan every
      // contact for each page (20 s a page on All time under load), so long
      // ranges timed out and the funnel showed 0 dials. Keyset pages use the
      // (created_at, id) index and look up only that page's contacts: ~30 ms.
      type Cursor = { created_at: string; id: string };
      const pageQuery = (cursor: Cursor | null) => {
        let query = supabase
          .from("call_logs")
          .select(`${RANGE_LOG_COLUMNS}, ${RANGE_CONTACT_COLUMNS}`)
          // created_at alone is not unique: id breaks ties so pages never skip or repeat rows.
          .order("created_at", { ascending: false })
          .order("id", { ascending: false })
          .limit(BATCH_SIZE);
        if (utcFrom) query = query.gte("created_at", utcFrom);
        if (utcTo) query = query.lte("created_at", utcTo);
        if (cursor) {
          query = query.or(
            `created_at.lt."${cursor.created_at}",and(created_at.eq."${cursor.created_at}",id.lt.${cursor.id})`,
          );
        }
        return query;
      };
      const fetchPage = async (cursor: Cursor | null) => {
        const r = await pageQuery(cursor);
        if (!r.error) return (r.data ?? []) as any[];
        const retry = await pageQuery(cursor);
        if (retry.error) throw retry.error;
        return (retry.data ?? []) as any[];
      };

      // Fast path: one round trip. public.get_call_logs_compact returns the
      // range's call logs as positional arrays plus one copy of each contact's
      // report fields (All time: ~0.35 s in the database, one request instead
      // of 26). Rebuilt here into the same shape the reports already read.
      const compact = (await (supabase.rpc as unknown as (
        fn: string, args: Record<string, unknown>,
      ) => Promise<{ data: unknown; error: unknown }>)("get_call_logs_compact", { _from: utcFrom ?? null, _to: utcTo ?? null }));
      if (!compact.error && compact.data) return expandCompactCallLogs(compact.data as unknown as CompactCallLogs);

      // Fallback (RPC missing or failed): keyset pages.
      const rows: any[] = [];
      let cursor: Cursor | null = null;
      // Hard stop well above any real range (1,000 pages = 1M dials).
      for (let i = 0; i < 1000; i++) {
        const page = await fetchPage(cursor);
        rows.push(...page);
        if (page.length < BATCH_SIZE) break;
        const last = page[page.length - 1];
        cursor = { created_at: last.created_at, id: last.id };
      }
      return rows;
}

// Client-side deduplication to prevent double-inserts from the dialer's fire-and-forget pattern
const recentInserts = new Map<string, number>();
const DEDUP_WINDOW_MS = 5_000;

function deduplicationKey(contactId: string, userId: string) {
  return `${contactId}::${userId}`;
}

export function useCreateCallLog() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (log: {
      contact_id: string;
      user_id: string;
      outcome: "no_answer" | "voicemail" | "not_interested" | "dnc" | "follow_up" | "booked" | "wrong_number" | "disqualified" | "gatekeeper";
      notes?: string;
      follow_up_date?: string | null;
      dialpad_call_id?: string | null;
      reached_connection?: boolean;
      reached_problem_awareness?: boolean;
      reached_solution_awareness?: boolean;
      reached_commitment?: boolean;
      opener_used_id?: string | null;
      exit_reason_connection?: string | null;
      exit_reason_problem?: string | null;
      exit_reason_solution?: string | null;
      exit_reason_commitment?: string | null;
      exit_reason_booking?: string | null;
      exit_reason_notes?: string | null;
    }) => {
      const key = deduplicationKey(log.contact_id, log.user_id);
      const lastInsert = recentInserts.get(key);
      const now = Date.now();

      if (lastInsert && now - lastInsert < DEDUP_WINDOW_MS) {
        console.warn("[useCreateCallLog] Duplicate insert suppressed for", key);
        // Return a minimal object so onSuccess still runs without error
        const { data: existing } = await supabase
          .from("call_logs")
          .select("*")
          .eq("contact_id", log.contact_id)
          .eq("user_id", log.user_id)
          .order("created_at", { ascending: false })
          .limit(1)
          .single();
        if (existing) return existing as CallLogWithContact;
      }

      recentInserts.set(key, now);
      // Prune old entries
      for (const [k, ts] of recentInserts) {
        if (now - ts > DEDUP_WINDOW_MS * 2) recentInserts.delete(k);
      }

      const { data, error } = await supabase
        .from("call_logs")
        .insert([log])
        .select("*")
        .single();
      if (error) throw error;
      return data as CallLogWithContact;
    },
    onSuccess: (createdLog) => {
      if (createdLog) {
        injectCallLogIntoCache(queryClient, createdLog);
      }
      queryClient.invalidateQueries({ queryKey: ["call-logs"] });
      queryClient.invalidateQueries({ queryKey: ["call-logs-range"] });
      queryClient.invalidateQueries({ queryKey: ["follow-ups"] });
      queryClient.invalidateQueries({ queryKey: ["contact-call-logs"] });
      queryClient.invalidateQueries({ queryKey: ["today-call-count"] });
      queryClient.invalidateQueries({ queryKey: ["weekly-call-logs"] });
    },
    onError: (error) => {
      console.error("[useCreateCallLog] Failed to save call log:", error);
    },
  });
}
