import { forwardRef, useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { OUTCOME_CONFIG, CallOutcome } from "@/data/mockData";
import { Skeleton } from "@/components/ui/skeleton";
import { Activity } from "lucide-react";

interface RealtimeLog {
  id: string;
  outcome: string;
  created_at: string;
  contact_id: string;
  user_id: string;
  contactName?: string;
  userName?: string;
}

/** Rows shown: the same as the leaderboard beside it on the Dashboard, so the two cards sit level. */
const FEED_ROWS = 5;

export const LiveActivityFeed = forwardRef<HTMLDivElement>(function LiveActivityFeed(_, ref) {
  const [items, setItems] = useState<RealtimeLog[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchRecent = async () => {
      setIsLoading(true);

      const { data } = await supabase
        .from("call_logs")
        .select("id, outcome, created_at, contact_id, user_id, contacts(business_name)")
        .order("created_at", { ascending: false })
        .limit(FEED_ROWS);

      if (data) {
        const userIds = [...new Set(data.map((d: any) => d.user_id))];
        const { data: profiles } = await supabase
          .from("profiles")
          .select("user_id, display_name")
          .in("user_id", userIds);
        const nameMap = new Map(profiles?.map((p) => [p.user_id, p.display_name]) || []);

        setItems(
          data.map((d: any) => ({
            id: d.id,
            outcome: d.outcome,
            created_at: d.created_at,
            contact_id: d.contact_id,
            user_id: d.user_id,
            contactName: d.contacts?.business_name || "Unknown",
            userName: nameMap.get(d.user_id) || "Rep",
          }))
        );
      }

      setIsLoading(false);
    };
    fetchRecent();

    const channel = supabase
      .channel("live-calls")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "call_logs" },
        async (payload) => {
          const log = payload.new as any;
          const { data: contact } = await supabase
            .from("contacts")
            .select("business_name")
            .eq("id", log.contact_id)
            .single();

          const newItem: RealtimeLog = {
            id: log.id,
            outcome: log.outcome,
            created_at: log.created_at,
            contact_id: log.contact_id,
            user_id: log.user_id,
            contactName: contact?.business_name || "Unknown",
            userName: "Rep",
          };

          setItems((prev) => [newItem, ...prev].slice(0, FEED_ROWS));
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  if (isLoading) {
    return (
      <div ref={ref} className="bg-card border border-border rounded-xl p-5">
        <div className="flex items-center gap-2 mb-4">
          <Activity className="h-4 w-4 text-primary" />
          <h3 className="text-[10px] uppercase tracking-widest text-muted-foreground">Live Activity</h3>
        </div>
        <div className="space-y-2">
          {Array.from({ length: 5 }).map((_, index) => (
            <div key={index} className="flex items-center gap-3 px-3 py-2 rounded-md bg-muted/40 border border-border">
              <Skeleton className="h-2.5 w-2.5 rounded-full shrink-0" />
              <Skeleton className="h-4 flex-1" />
              <Skeleton className="h-4 w-20" />
              <Skeleton className="h-4 w-12" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div ref={ref} className="bg-card border border-border rounded-xl p-5">
        <div className="flex items-center gap-2 mb-4">
          <Activity className="h-4 w-4 text-primary" />
          <h3 className="text-[10px] uppercase tracking-widest text-muted-foreground">Live Activity</h3>
        </div>
        <div className="rounded-md border border-dashed border-border bg-muted/30 px-4 py-8 text-center">
          <p className="text-sm font-medium text-foreground">No recent call activity</p>
          <p className="mt-1 text-xs text-muted-foreground">New call outcomes will appear here in real time.</p>
        </div>
      </div>
    );
  }

  return (
    <div ref={ref} className="bg-card border border-border rounded-xl p-5">
      <div className="flex items-center gap-2 mb-4">
        <div className="relative">
          <Activity className="h-4 w-4 text-primary" />
          <span className="absolute -top-1 -right-1 h-2 w-2 bg-primary rounded-full animate-pulse" />
        </div>
        <h3 className="text-[10px] uppercase tracking-widest text-muted-foreground">Live Activity</h3>
      </div>
      <div className="space-y-2">
        {items.map((item) => {
          const config = OUTCOME_CONFIG[item.outcome as CallOutcome];
          const ago = getTimeAgo(item.created_at);
          return (
            <div key={item.id} className="flex items-center gap-3 px-3 py-2 rounded-md bg-muted/50 border border-border">
              <div className={`w-2 h-2 rounded-full shrink-0 ${config?.bgClass || "bg-muted-foreground"}`} />
              <span className="text-sm text-foreground flex-1 truncate">{item.contactName}</span>
              <span className="text-xs text-muted-foreground shrink-0">{config?.label || item.outcome}</span>
              <span className="text-[10px] font-mono text-muted-foreground shrink-0">{ago}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
});

function getTimeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}
